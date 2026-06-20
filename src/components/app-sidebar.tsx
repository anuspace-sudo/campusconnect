
"use client"

import * as React from "react"
import { 
  Compass, 
  BrainCircuit, 
  MessageSquare, 
  LayoutDashboard, 
  Search, 
  ArrowRightLeft, 
  Map, 
  Briefcase,
  Users,
  Settings
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname } from "next/navigation"

const mainNav = [
  { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
  { title: "Explorer", icon: Search, url: "/explorer" },
  { title: "Discovery Quiz", icon: BrainCircuit, url: "/quiz" },
  { title: "AI Advisor", icon: MessageSquare, url: "/advisor" },
  { title: "Comparison Tool", icon: ArrowRightLeft, url: "/compare" },
  { title: "Roadmaps", icon: Map, url: "/roadmap" },
  { title: "Tools Hub", icon: Briefcase, url: "/hub" },
  { title: "Community", icon: Users, url: "/community" },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar className="border-r border-white/5 bg-background/50 backdrop-blur-xl">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Compass className="h-5 w-5" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-foreground">
            CareerCompass
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {mainNav.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.url}
                className={`transition-colors duration-200 ${
                  pathname === item.url 
                    ? "bg-primary/10 text-primary font-medium" 
                    : "text-muted-foreground hover:bg-white/5"
                }`}
              >
                <Link href={item.url} className="flex items-center gap-3">
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="text-muted-foreground">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
