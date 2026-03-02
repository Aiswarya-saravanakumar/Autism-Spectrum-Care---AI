"use client"

import * as React from "react"
import { Shell } from "@/components/layout/shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  BarChart,
  Bar
} from "recharts"
import { Download, Calendar, Filter } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const moodData = [
  { day: "Mon", score: 80 },
  { day: "Tue", score: 65 },
  { day: "Wed", score: 90 },
  { day: "Thu", score: 45 },
  { day: "Fri", score: 70 },
  { day: "Sat", score: 85 },
  { day: "Sun", score: 95 },
]

const meltdownData = [
  { week: "Week 1", count: 4 },
  { week: "Week 2", count: 2 },
  { week: "Week 3", count: 5 },
  { week: "Week 4", count: 1 },
]

export default function ProgressDashboard() {
  const { toast } = useToast()

  const handleExport = () => {
    toast({
      title: "Generating PDF Report",
      description: "Leo's progress report is being compiled and will download shortly.",
    })
  }

  return (
    <Shell>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground font-headline">Therapy Progress</h2>
            <p className="text-muted-foreground">Visualizing behavioral patterns and therapeutic success.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Last 30 Days
            </Button>
            <Button onClick={handleExport} className="bg-primary">
              <Download className="mr-2 h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Mood Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Mood Stability Trend</CardTitle>
              <CardDescription>Daily emotional regulation index (0-100)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={moodData}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} 
                    />
                    <Area type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Meltdown occurrences */}
          <Card>
            <CardHeader>
              <CardTitle>Meltdown Frequency</CardTitle>
              <CardDescription>Number of meltdowns recorded per week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={meltdownData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                    <XAxis dataKey="week" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip 
                       cursor={{fill: 'hsl(var(--primary) / 0.05)'}}
                       contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <Bar dataKey="count" fill="hsl(var(--accent))" radius={[6, 6, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Summary Stats */}
          <Card className="md:col-span-2">
             <CardHeader>
               <CardTitle>Metric Summaries</CardTitle>
             </CardHeader>
             <CardContent className="grid gap-4 md:grid-cols-4">
               {[
                 { label: "Sleep Avg", value: "8.2h", trend: "+5%", positive: true },
                 { label: "Comm. Attempts", value: "242", trend: "+12%", positive: true },
                 { label: "Task Success", value: "88%", trend: "+2%", positive: true },
                 { label: "Social Interacts", value: "14", trend: "-2", positive: false },
               ].map((stat, i) => (
                 <div key={i} className="bg-muted/50 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                   <p className="text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">{stat.label}</p>
                   <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                   <p className={`text-xs font-bold ${stat.positive ? "text-green-500" : "text-red-500"}`}>
                     {stat.trend}
                   </p>
                 </div>
               ))}
             </CardContent>
          </Card>
        </div>
      </div>
    </Shell>
  )
}