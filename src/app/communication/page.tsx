"use client"

import * as React from "react"
import { Shell } from "@/components/layout/shell"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Volume2, Mic, MicOff, MessageCircle, Sparkles } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { cn } from "@/lib/utils"
import { interactWithAssistant, type CommunicationAssistantOutput } from "@/ai/flows/communication-assistant-flow"
import { useToast } from "@/hooks/use-toast"
import { useCalmMode } from "@/components/calm-mode-provider"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { useUser, useFirestore } from "@/firebase"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"

const commIcons = [
  { id: "eat", label: "Eat", phrase: "I am hungry", icon: PlaceHolderImages.find(i => i.id === "eat-icon")?.imageUrl, color: "bg-orange-100 border-orange-200" },
  { id: "drink", label: "Drink", phrase: "I want a drink", icon: PlaceHolderImages.find(i => i.id === "drink-icon")?.imageUrl, color: "bg-blue-100 border-blue-200" },
  { id: "toilet", label: "Toilet", phrase: "I need the bathroom", icon: PlaceHolderImages.find(i => i.id === "toilet-icon")?.imageUrl, color: "bg-slate-100 border-slate-200" },
  { id: "happy", label: "Happy", phrase: "I feel happy", icon: PlaceHolderImages.find(i => i.id === "happy-icon")?.imageUrl, color: "bg-green-100 border-green-200" },
  { id: "angry", label: "Angry", phrase: "I feel upset", icon: PlaceHolderImages.find(i => i.id === "angry-icon")?.imageUrl, color: "bg-red-100 border-red-200" },
  { id: "help", label: "Help", phrase: "I need help please", icon: PlaceHolderImages.find(i => i.id === "help-icon")?.imageUrl, color: "bg-purple-100 border-purple-200" },
]

// Avatar Component
const Avatar = ({ status, isListening, isTalking, isCalm }: { status: string, isListening: boolean, isTalking: boolean, isCalm: boolean }) => {
  return (
    <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
      <div className={cn(
        "absolute inset-0 rounded-full transition-all duration-700 opacity-20 blur-2xl",
        isListening ? "bg-blue-400 animate-pulse" : isTalking ? "bg-primary" : "bg-primary/30"
      )} />
      
      <svg viewBox="0 0 200 200" className="w-full h-full relative z-10 drop-shadow-lg">
        <circle cx="100" cy="100" r="80" fill="#FFE0B2" stroke="#FFB74D" strokeWidth="4" />
        <g className={cn(!isCalm && "animate-bounce")}>
          <circle cx="70" cy="85" r="8" fill="#424242" />
          <circle cx="130" cy="85" r="8" fill="#424242" />
        </g>
        <path 
          d={isTalking ? "M70 130 Q100 160 130 130" : "M75 130 Q100 145 125 130"} 
          fill="none" 
          stroke="#EF5350" 
          strokeWidth="6" 
          strokeLinecap="round"
          className={cn(isTalking && "animate-pulse")}
        />
        {status === 'correct' && (
          <g>
            <circle cx="55" cy="110" r="10" fill="#FFCDD2" opacity="0.6" />
            <circle cx="145" cy="110" r="10" fill="#FFCDD2" opacity="0.6" />
          </g>
        )}
      </svg>
    </div>
  )
}

export default function CommunicationBoard() {
  const { toast } = useToast()
  const { user } = useUser()
  const db = useFirestore()
  const { isCalmMode } = useCalmMode()
  const [activePhrase, setActivePhrase] = React.useState<string | null>(null)
  const [isListening, setIsListening] = React.useState(false)
  const [isTalking, setIsTalking] = React.useState(false)
  const [feedback, setFeedback] = React.useState<CommunicationAssistantOutput | null>(null)
  const [mode, setMode] = React.useState<'board' | 'chat'>('board')

  const speak = React.useCallback((text: string, onEnd?: () => void) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.8
      utterance.pitch = 1.2
      utterance.onstart = () => setIsTalking(true)
      utterance.onend = () => {
        setIsTalking(false)
        onEnd?.()
      }
      window.speechSynthesis.speak(utterance)
    }
  }, [])

  const handleCardTap = (item: typeof commIcons[0]) => {
    setActivePhrase(item.phrase)
    setFeedback(null)
    const fullPrompt = `${item.phrase}. Can you say it with me?`
    speak(fullPrompt, () => {
      startListening(item.phrase)
    })
  }

  const startListening = (expected?: string) => {
    if (!('webkitSpeechRecognition' in window)) {
      toast({ title: "Speech recognition not supported", variant: "destructive" })
      return;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.interimResults = false

    recognition.onstart = () => setIsListening(true)
    recognition.onend = () => setIsListening(false)
    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript
      processSpeech(transcript, expected)
    }

    recognition.start()
  }

  const processSpeech = async (spokenText: string, expected?: string) => {
    const userMessage = spokenText; // Store recognized text as requested
    console.log("Buddy is processing speech:", userMessage);

    try {
      const response = await interactWithAssistant({
        isEvaluation: mode !== 'chat',
        expectedPhrase: expected,
        spokenText: userMessage
      });

      if (!response) {
        throw new Error("No response from Buddy");
      }
      
      setFeedback(response)
      speak(response.reply)

      if (user && db) {
        const sessionRef = collection(db, "communication_sessions");
        const sessionData = {
          userId: user.uid,
          timestamp: serverTimestamp(),
          mode: mode === 'chat' ? 'conversation' : 'repetition',
          attempts: [{
            word: expected || 'conversation',
            expectedPhrase: expected || '',
            spokenText: userMessage,
            isCorrect: response.status === 'correct',
            feedback: response.reply
          }]
        };

        addDoc(sessionRef, sessionData)
          .catch(async (serverError) => {
            const permissionError = new FirestorePermissionError({
              path: sessionRef.path,
              operation: 'create',
              requestResourceData: sessionData,
            });
            errorEmitter.emit('permission-error', permissionError);
          });
      }
    } catch (error) {
      console.error("Buddy Error:", error);
      toast({ 
        title: "Buddy is shy right now", 
        description: "Sorry, I’m having trouble responding right now. Please try again.", 
        variant: "destructive" 
      });
    }
  }

  const toggleBuddyMode = () => {
    const newMode = mode === 'board' ? 'chat' : 'board';
    setMode(newMode);
    setActivePhrase(null);
    setFeedback(null);
    const message = newMode === 'chat' ? "Hi! I'm Buddy. Let's talk!" : "Okay, let's look at the cards together.";
    speak(message);
  }

  return (
    <Shell>
      <div className="max-w-6xl mx-auto space-y-8 pb-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-card p-6 rounded-3xl shadow-sm border">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-foreground font-headline">Communication Buddy</h2>
            <p className="text-muted-foreground">Interactive speech support for Leo.</p>
          </div>
          
          <div className="flex gap-4">
            <Button 
              variant={mode === 'chat' ? 'default' : 'outline'} 
              className="rounded-full h-12 px-6 gap-2 border-2"
              onClick={toggleBuddyMode}
            >
              <MessageCircle className="h-5 w-5" />
              {mode === 'chat' ? 'Stop Chat' : 'Talk with Buddy'}
            </Button>
            <Button 
              variant="outline" 
              className="rounded-full h-12 px-6 gap-2 border-2"
              onClick={() => startListening()}
            >
              {isListening ? <MicOff className="h-5 w-5 animate-pulse text-red-500" /> : <Mic className="h-5 w-5" />}
              {isListening ? 'Buddy is Listening...' : 'Talk to Buddy'}
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <Card className="border-none bg-transparent shadow-none overflow-visible">
            <CardContent className="flex flex-col items-center gap-6 p-0">
              <Avatar 
                status={feedback?.status || 'idle'} 
                isListening={isListening} 
                isTalking={isTalking}
                isCalm={isCalmMode}
              />
              <div className="text-center max-w-sm">
                {feedback ? (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className={cn(
                      "inline-flex items-center gap-2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2",
                      feedback.status === 'correct' ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                    )}>
                      <Sparkles className="h-3 w-3" />
                      {feedback.status}
                    </div>
                    <p className="text-xl font-bold text-slate-700">{feedback.reply}</p>
                  </div>
                ) : activePhrase ? (
                  <p className="text-lg text-muted-foreground italic">"Say: {activePhrase}"</p>
                ) : (
                  <p className="text-lg text-muted-foreground">Tap a card below to start!</p>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {commIcons.map((item) => (
              <Card 
                key={item.id} 
                className={cn(
                  "cursor-pointer transition-all hover:scale-105 active:scale-95 border-2 shadow-sm rounded-3xl",
                  item.color,
                  activePhrase === item.phrase ? "ring-4 ring-primary ring-offset-4" : ""
                )}
                onClick={() => handleCardTap(item)}
              >
                <CardContent className="flex flex-col items-center justify-center p-6 gap-4">
                  <div className="relative h-20 w-20 rounded-full overflow-hidden bg-white/60 border-2 shadow-inner">
                     <img 
                      src={item.icon} 
                      alt={item.label} 
                      className="h-full w-full object-cover" 
                      data-ai-hint={item.label.toLowerCase()} 
                    />
                  </div>
                  <span className="text-xl font-black text-slate-700 uppercase tracking-tight">{item.label}</span>
                  <div className="flex gap-2">
                    <Volume2 className="h-4 w-4 text-slate-400" />
                    <Sparkles className="h-4 w-4 text-primary opacity-50" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {isListening && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-primary text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-4 animate-bounce z-50">
            <Mic className="h-6 w-6 animate-pulse" />
            <span className="font-bold">Speak now, Leo! Buddy is listening...</span>
          </div>
        )}
      </div>
    </Shell>
  )
}
