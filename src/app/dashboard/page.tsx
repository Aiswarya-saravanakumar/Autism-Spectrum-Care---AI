"use client"

import * as React from "react"
import { Shell } from "@/components/layout/shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { 
  Plus, 
  AlertTriangle, 
  Calendar, 
  TrendingUp, 
  MessageCircle,
  Clock,
  BrainCircuit
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function Dashboard() {
  const [meltdownRisk, setMeltdownRisk] = React.useState(35)
  const [todayMood, setTodayMood] = React.useState("Calm")

  return (
    <Shell>
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground font-headline">Welcome back, Leo's Family</h2>
          <p className="text-muted-foreground">Here is how Leo is doing today.</p>
        </div>

        {/* Top Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Daily Mood</CardTitle>
              <Smile className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayMood}</div>
              <p className="text-xs text-muted-foreground">Logged 2 hours ago</p>
            </CardContent>
          </Card>
          <Card className="bg-accent/5 border-accent/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sleep Hours</CardTitle>
              <Clock className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8.5 hrs</div>
              <p className="text-xs text-muted-foreground">+1.2 hrs from yesterday</p>
            </CardContent>
          </Card>
          <Card className="bg-orange-50 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Meltdown Risk</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{meltdownRisk}%</div>
              <Progress value={meltdownRisk} className="mt-2 h-2" />
            </CardContent>
          </Card>
          <Card className="bg-green-50 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Next Task</CardTitle>
              <Calendar className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Quiet Time</div>
              <p className="text-xs text-muted-foreground">Starts in 15 mins</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          {/* Recent Routine */}
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Today's Routine</CardTitle>
              <CardDescription>Scheduled tasks for Leo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { title: "Breakfast", time: "08:00 AM", status: "Completed" },
                  { title: "Reading Time", time: "09:30 AM", status: "Completed" },
                  { title: "Outdoor Play", time: "11:00 AM", status: "Current" },
                  { title: "Quiet Time", time: "01:00 PM", status: "Upcoming" },
                ].map((task, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg border p-3">
                    <div className="flex items-center gap-3">
                      <div className={cn("h-3 w-3 rounded-full", 
                        task.status === "Completed" ? "bg-green-400" : 
                        task.status === "Current" ? "bg-primary animate-pulse" : "bg-muted"
                      )} />
                      <div>
                        <p className="text-sm font-medium">{task.title}</p>
                        <p className="text-xs text-muted-foreground">{task.time}</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">{task.status}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Frequently used tools</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-24 flex-col gap-2 rounded-xl border-2" asChild>
                <Link href="/behavior">
                  <Plus className="h-6 w-6 text-primary" />
                  <span>Log Behavior</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-24 flex-col gap-2 rounded-xl border-2" asChild>
                <Link href="/communication">
                   <MessageCircle className="h-6 w-6 text-accent" />
                   <span>Comm Board</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-24 flex-col gap-2 rounded-xl border-2" asChild>
                <Link href="/chat">
                   <BrainCircuit className="h-6 w-6 text-primary" />
                   <span>AI Assistant</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-24 flex-col gap-2 rounded-xl border-2" asChild>
                <Link href="/progress">
                   <TrendingUp className="h-6 w-6 text-green-500" />
                   <span>Progress</span>
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Shell>
  )
}

function Smile(props: any) {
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
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" x2="9.01" y1="9" y2="9" />
      <line x1="15" x2="15.01" y1="9" y2="9" />
    </svg>
  )
}
