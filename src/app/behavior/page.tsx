"use client"

import * as React from "react"
import { Shell } from "@/components/layout/shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Smile, Frown, Zap, Coffee, CloudRain, Save } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

const moods = [
  { id: "happy", label: "Happy", icon: Smile, color: "text-green-500" },
  { id: "calm", label: "Calm", icon: Coffee, color: "text-blue-500" },
  { id: "anxious", label: "Anxious", icon: CloudRain, color: "text-yellow-500" },
  { id: "overstimulated", label: "Overstimulated", icon: Zap, color: "text-red-500" },
]

const triggers = [
  "Noise", "Routine Change", "Crowd", "Sensory Discomfort", "Hunger", "Tiredness"
]

export default function BehaviorTracker() {
  const { toast } = useToast()
  const [loading, setLoading] = React.useState(false)

  const handleSave = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Log saved successfully",
        description: "The behavior data has been securely stored in Leo's profile.",
      })
    }, 1000)
  }

  return (
    <Shell>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground font-headline">Behavior Tracker</h2>
          <p className="text-muted-foreground">Log daily data to help monitor patterns and reduce meltdown risks.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Daily Log</CardTitle>
            <CardDescription>How was Leo's day so far?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Mood Selection */}
            <div className="space-y-4">
              <Label>Primary Mood</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {moods.map((mood) => {
                  const Icon = mood.icon
                  return (
                    <Button 
                      key={mood.id} 
                      variant="outline" 
                      className="h-20 flex-col gap-2 rounded-xl border-2 hover:bg-muted"
                    >
                      <Icon className={cn("h-6 w-6", mood.color)} />
                      <span className="text-xs font-medium">{mood.label}</span>
                    </Button>
                  )
                })}
              </div>
            </div>

            {/* Sleep & Triggers */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <Label htmlFor="sleep">Sleep Hours (Last night)</Label>
                <Input id="sleep" type="number" placeholder="e.g. 8" />
                
                <Label>Did a meltdown occur?</Label>
                <RadioGroup defaultValue="no" className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="m-yes" />
                    <Label htmlFor="m-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="m-no" />
                    <Label htmlFor="m-no">No</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-4">
                <Label>Identified Triggers</Label>
                <div className="grid grid-cols-2 gap-3">
                  {triggers.map((trigger) => (
                    <div key={trigger} className="flex items-center space-x-2">
                      <Checkbox id={trigger} />
                      <Label htmlFor={trigger} className="text-xs">{trigger}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-4">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea 
                id="notes" 
                placeholder="Describe any specific events or observations..." 
                className="min-h-[120px]"
              />
            </div>

            <Button className="w-full h-12 text-lg" onClick={handleSave} disabled={loading}>
              <Save className="mr-2 h-5 w-5" />
              {loading ? "Saving..." : "Save Daily Log"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </Shell>
  )
}
