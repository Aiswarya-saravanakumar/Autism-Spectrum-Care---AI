
"use client"

import * as React from "react"
import { Shell } from "@/components/layout/shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Brain, CheckCircle2 } from "lucide-react"
import { personalizedSensoryRecommendations, type PersonalizedSensoryRecommendationsOutput } from "@/ai/flows/personalized-sensory-recommendations"
import { useToast } from "@/hooks/use-toast"

export default function SensoryAnalyzer() {
  const { toast } = useToast()
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<PersonalizedSensoryRecommendationsOutput | null>(null)

  const [form, setForm] = React.useState({
    childAge: "5",
    soundSensitivity: "",
    lightSensitivity: "",
    touchSensitivity: "",
    movementSensitivity: "",
    additionalNotes: ""
  })

  const handleAnalyze = async () => {
    if (!form.soundSensitivity || !form.lightSensitivity) {
       toast({ title: "Please fill the sensory details", variant: "destructive" })
       return
    }

    setLoading(true)
    try {
      const data = await personalizedSensoryRecommendations(form)
      setResult(data)
    } catch (error) {
      toast({ title: "Analysis failed", description: "Please try again.", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Shell>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground font-headline">Sensory Profile Analyzer</h2>
          <p className="text-muted-foreground">Complete the questionnaire to receive personalized environment recommendations.</p>
        </div>

        {!result ? (
          <Card className="border-none shadow-xl">
            <CardHeader>
              <CardTitle>Sensory Questionnaire</CardTitle>
              <CardDescription>Describe how Leo reacts to different sensory inputs.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Sound Sensitivity</Label>
                  <Input 
                    placeholder="e.g. covers ears for vacuum, loves music" 
                    value={form.soundSensitivity}
                    onChange={(e) => setForm({...form, soundSensitivity: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Light Sensitivity</Label>
                  <Input 
                    placeholder="e.g. squinting in sun, prefers dim lights" 
                    value={form.lightSensitivity}
                    onChange={(e) => setForm({...form, lightSensitivity: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Touch Sensitivity</Label>
                  <Input 
                    placeholder="e.g. avoids tags, loves deep pressure" 
                    value={form.touchSensitivity}
                    onChange={(e) => setForm({...form, touchSensitivity: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Movement Sensitivity</Label>
                  <Input 
                    placeholder="e.g. constant spinning, avoids swings" 
                    value={form.movementSensitivity}
                    onChange={(e) => setForm({...form, movementSensitivity: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Additional Observations</Label>
                <Textarea 
                  placeholder="Any other specific sensory behaviors..." 
                  value={form.additionalNotes}
                  onChange={(e) => setForm({...form, additionalNotes: e.target.value})}
                />
              </div>
              <Button className="w-full h-12" onClick={handleAnalyze} disabled={loading}>
                <Brain className="mr-2 h-5 w-5" />
                {loading ? "Analyzing..." : "Generate AI Profile"}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <Card className="border-primary bg-primary/5">
                <CardHeader>
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <Sparkles className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-widest">AI Result</span>
                  </div>
                  <CardTitle className="text-2xl">{result.sensoryProfileClassification}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                   <div>
                     <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                        Environmental Recommendations
                     </h3>
                     <ul className="grid gap-3">
                        {result.environmentalRecommendations.map((rec, i) => (
                          <li key={i} className="flex gap-3 bg-white p-4 rounded-xl shadow-sm border">
                             <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold shrink-0">
                               {i + 1}
                             </div>
                             <p className="text-sm text-slate-700 leading-relaxed">{rec}</p>
                          </li>
                        ))}
                     </ul>
                   </div>
                   <Button variant="outline" className="w-full" onClick={() => setResult(null)}>
                     Retake Analysis
                   </Button>
                </CardContent>
             </Card>
          </div>
        )}
      </div>
    </Shell>
  )
}
