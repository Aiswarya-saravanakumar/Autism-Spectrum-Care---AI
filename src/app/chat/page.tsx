"use client"

import * as React from "react"
import { Shell } from "@/components/layout/shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, Bot, User, Sparkles, AlertCircle } from "lucide-react"
import { caregiverChatbotAssistance, type CaregiverChatbotAssistanceOutput } from "@/ai/flows/caregiver-chatbot-assistance-flow"
import { cn } from "@/lib/utils"

type Message = {
  role: "user" | "bot"
  content: string | CaregiverChatbotAssistanceOutput
}

export default function AIChat() {
  const [messages, setMessages] = React.useState<Message[]>([
    { role: "bot", content: "Hello! I'm SpectrumCare AI Assistant. How can I support you and Leo today?" }
  ])
  const [input, setInput] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const scrollRef = React.useRef<HTMLDivElement>(null)

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMsg = input
    setInput("")
    setMessages(prev => [...prev, { role: "user", content: userMsg }])
    setIsLoading(true)

    try {
      const response = await caregiverChatbotAssistance({ question: userMsg })
      setMessages(prev => [...prev, { role: "bot", content: response }])
    } catch (error) {
       setMessages(prev => [...prev, { role: "bot", content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment." }])
    } finally {
      setIsLoading(false)
    }
  }

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  return (
    <Shell>
      <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground font-headline">AI Care Assistant</h2>
          <p className="text-muted-foreground">Compassionate guidance for your caregiving journey.</p>
        </div>

        <Card className="flex-1 flex flex-col overflow-hidden border-none shadow-xl bg-card/50">
          <CardHeader className="border-b bg-card px-6 py-4">
             <div className="flex items-center gap-3">
               <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white">
                 <Bot className="h-6 w-6" />
               </div>
               <div>
                 <CardTitle className="text-lg">SpectrumCare AI</CardTitle>
                 <span className="text-xs text-green-500 font-medium">Online & Ready to Help</span>
               </div>
             </div>
          </CardHeader>
          
          <CardContent className="flex-1 p-0 relative">
            <ScrollArea className="h-full p-6">
              <div className="space-y-6">
                {messages.map((msg, i) => (
                  <div key={i} className={cn("flex gap-4", msg.role === "user" ? "flex-row-reverse" : "flex-row")}>
                    <Avatar className="h-8 w-8 shrink-0">
                      {msg.role === "bot" ? (
                        <>
                          <AvatarImage src="" />
                          <AvatarFallback className="bg-primary text-white"><Bot className="h-4 w-4" /></AvatarFallback>
                        </>
                      ) : (
                        <>
                          <AvatarImage src="https://picsum.photos/seed/user/32/32" />
                          <AvatarFallback>SC</AvatarFallback>
                        </>
                      )}
                    </Avatar>
                    
                    <div className={cn(
                      "max-w-[80%] rounded-2xl p-4 shadow-sm",
                      msg.role === "user" ? "bg-primary text-white" : "bg-white border"
                    )}>
                      {typeof msg.content === "string" ? (
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-primary">
                            <Sparkles className="h-4 w-4" />
                            <span className="font-bold text-xs uppercase tracking-wider">AI Insight</span>
                          </div>
                          <div>
                            <h4 className="font-bold text-sm mb-1">Possible Cause</h4>
                            <p className="text-sm text-slate-700">{msg.content.possibleCause}</p>
                          </div>
                          <div>
                            <h4 className="font-bold text-sm mb-1">Immediate Action Steps</h4>
                            <p className="text-sm text-slate-700">{msg.content.immediateActionSteps}</p>
                          </div>
                          <div>
                            <h4 className="font-bold text-sm mb-1">Preventive Suggestions</h4>
                            <p className="text-sm text-slate-700">{msg.content.preventiveSuggestions}</p>
                          </div>
                          <div className="pt-2 border-t mt-2 flex items-start gap-2 italic text-[10px] text-muted-foreground">
                            <AlertCircle className="h-3 w-3 shrink-0" />
                            <p>{msg.content.disclaimer}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-4">
                    <Avatar className="h-8 w-8">
                       <AvatarFallback className="bg-primary text-white animate-pulse"><Bot className="h-4 w-4" /></AvatarFallback>
                    </Avatar>
                    <div className="bg-white border rounded-2xl p-4 shadow-sm flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce" />
                      <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]" />
                      <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>
          </CardContent>

          <div className="p-4 border-t bg-card">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }} 
              className="flex gap-2"
            >
              <Input 
                placeholder="Ask about behaviors, routines, or support..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 rounded-full border-2 focus-visible:ring-primary"
              />
              <Button type="submit" size="icon" className="rounded-full h-10 w-10 shrink-0" disabled={isLoading}>
                <Send className="h-5 w-5" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </Shell>
  )
}
