"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Activity, 
  CalendarClock, 
  Smile, 
  MessageSquare, 
  Settings, 
  BrainCircuit, 
  LogOut,
  Moon,
  Sun,
  Accessibility
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useCalmMode } from "@/components/calm-mode-provider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Behavior Logs", href: "/behavior", icon: Activity },
  { name: "Routine Builder", href: "/routines", icon: CalendarClock },
  { name: "Sensory Profile", href: "/sensory", icon: BrainCircuit },
  { name: "Comm Board", href: "/communication", icon: MessageSquare },
  { name: "Therapy Progress", href: "/progress", icon: Smile },
  { name: "AI Care Chat", href: "/chat", icon: MessageSquare },
]

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { isCalmMode, toggleCalmMode } = useCalmMode()

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar Desktop */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 flex-col border-r bg-card md:flex">
        <div className="flex h-16 items-center px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-headline font-bold text-2xl text-primary">
            <Smile className="h-8 w-8" />
            <span>SpectrumCare AI</span>
          </Link>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <Icon className={cn("mr-3 h-5 w-5", isActive ? "" : "text-muted-foreground group-hover:text-accent-foreground")} />
                {item.name}
              </Link>
            )
          })}
        </nav>
        <div className="border-t p-4">
          <Button 
            variant="outline" 
            className={cn("w-full justify-start gap-3", isCalmMode && "bg-accent/20 border-accent")} 
            onClick={toggleCalmMode}
          >
            <Accessibility className="h-5 w-5" />
            {isCalmMode ? "Disable Calm Mode" : "Enable Calm Mode"}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col md:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-md md:px-8">
          <div className="md:hidden">
             <Smile className="h-8 w-8 text-primary" />
          </div>
          <div className="hidden md:block">
             <h1 className="text-sm font-medium text-muted-foreground">Welcome back, Sarah</h1>
          </div>
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="https://picsum.photos/seed/user/32/32" />
                    <AvatarFallback>SC</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Sarah Chen</p>
                    <p className="text-xs leading-none text-muted-foreground">sarah@neunest.com</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Profile Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
