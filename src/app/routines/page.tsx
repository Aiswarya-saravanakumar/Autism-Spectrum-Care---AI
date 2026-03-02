"use client"

import * as React from "react"
import { Shell } from "@/components/layout/shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Clock, Play, Trash2, CheckCircle2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

const initialRoutines = [
  { id: 1, name: "Breakfast", time: "08:00", duration: "30", active: false },
  { id: 2, name: "Reading Time", time: "09:30", duration: "45", active: false },
  { id: 3, name: "Outdoor Play", time: "11:00", duration: "60", active: true },
  { id: 4, name: "Quiet Time", time: "13:00", duration: "90", active: false },
]

export default function RoutineBuilder() {
  const { toast } = useToast()
  const [routines, setRoutines] = React.useState(initialRoutines)
  const [isAdding, setIsAdding] = React.useState(false)

  const toggleActive = (id: number) => {
    setRoutines(prev => prev.map(r => 
      r.id === id ? { ...r, active: !r.active } : { ...r, active: false }
    ))
    toast({ title: "Routine Status Updated" })
  }

  const deleteRoutine = (id: number) => {
    setRoutines(prev => prev.filter(r => r.id !== id))
    toast({ title: "Task Removed" })
  }

  return (
    <Shell>
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground font-headline">Routine Builder</h2>
            <p className="text-muted-foreground">Manage Leo's daily structure and visual timers.</p>
          </div>
          <Button onClick={() => setIsAdding(true)} className="bg-primary">
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </div>

        {/* Current Timer */}
        {routines.some(r => r.active) && (
          <Card className="bg-primary text-white border-none shadow-2xl shadow-primary/20 overflow-hidden relative">
             <div className="absolute right-0 top-0 opacity-10 scale-150 rotate-12">
               <Clock size={200} />
             </div>
             <CardContent className="p-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                   <p className="text-primary-foreground/80 font-medium uppercase tracking-widest text-xs mb-2">Current Active Task</p>
                   <h3 className="text-4xl font-black">{routines.find(r => r.active)?.name}</h3>
                   <div className="flex items-center gap-2 mt-2 text-primary-foreground/90 font-medium">
                      <Clock className="h-4 w-4" />
                      Started at {routines.find(r => r.active)?.time}
                   </div>
                </div>
                <div className="text-center">
                   <div className="text-6xl font-black mb-1">42:15</div>
                   <p className="text-sm font-medium text-primary-foreground/70 uppercase">Minutes Remaining</p>
                </div>
                <div className="flex gap-4">
                   <Button variant="secondary" className="bg-white/20 hover:bg-white/30 border-none text-white font-bold h-12 px-8 rounded-full">
                     PAUSE
                   </Button>
                   <Button variant="secondary" className="bg-white text-primary hover:bg-white/90 font-bold h-12 px-8 rounded-full shadow-lg">
                     FINISH
                   </Button>
                </div>
             </CardContent>
          </Card>
        )}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
           {routines.map((item) => (
             <Card key={item.id} className={cn(
               "transition-all duration-300 border-2",
               item.active ? "border-primary shadow-md" : "border-transparent"
             )}>
               <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={cn(
                      "h-12 w-12 rounded-xl flex items-center justify-center shrink-0",
                      item.active ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                    )}>
                      {item.active ? <Play className="h-6 w-6" /> : <Clock className="h-6 w-6" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{item.name}</h4>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {item.time}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-slate-300" />
                        <span>{item.duration} mins</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button 
                      variant={item.active ? "default" : "outline"} 
                      onClick={() => toggleActive(item.id)}
                      className={cn(item.active && "bg-primary")}
                    >
                      {item.active ? "Stop Timer" : "Start Timer"}
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => deleteRoutine(item.id)}>
                      <Trash2 className="h-4 w-4 text-muted-foreground hover:text-red-500" />
                    </Button>
                  </div>
               </CardContent>
             </Card>
           ))}
        </div>

        {/* AI Insight Placeholder */}
        <Card className="bg-accent/5 border-dashed border-accent">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-white shrink-0">
               <Brain className="h-5 w-5" />
            </div>
            <div>
               <h4 className="font-bold text-accent mb-1 uppercase tracking-tight text-sm">AI Routine Optimization</h4>
               <p className="text-sm text-slate-700">
                 Leo frequently reports "Overstimulation" after <b>Outdoor Play</b>. 
                 Consider adding a 5-minute <b>Breathing Exercise</b> immediately following outdoor activities to help regulation.
               </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Shell>
  )
}

function Brain(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9.5 2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3Z" />
      <path d="M14.5 2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3Z" />
      <path d="M7 6a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4 4 4 0 0 1-4-4v-1a4 4 0 0 1 4-4Z" />
      <path d="M17 6a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4 4 4 0 0 1-4-4v-1a4 4 0 0 1 4-4Z" />
      <path d="M7 15v2a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-2" />
    </svg>
  )
}
