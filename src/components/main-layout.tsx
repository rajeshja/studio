
"use client";

import * as React from "react";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Shapes,
  Download,
  Settings,
  BotMessageSquare,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar className="flex flex-col" collapsible="icon">
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <BotMessageSquare className="h-8 w-8 text-primary" />
              <span className="text-xl font-semibold group-data-[collapsible=icon]:hidden">
                RetailSim
              </span>
            </div>
          </SidebarHeader>
          <SidebarContent className="flex-1 p-2">
            <SidebarMenu>
              <SidebarMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <SidebarMenuButton asChild isActive={pathname === '/'} tooltip="Dashboard">
                    <a>
                      <LayoutDashboard />
                      Dashboard
                    </a>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                 <Link href="/pattern-editor" legacyBehavior passHref>
                    <SidebarMenuButton asChild isActive={pathname === '/pattern-editor'} tooltip="Pattern Editor">
                      <a>
                        <Shapes />
                        Pattern Editor
                      </a>
                    </SidebarMenuButton>
                 </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                 <Link href="/data-exporter" legacyBehavior passHref>
                    <SidebarMenuButton asChild isActive={pathname === '/data-exporter'} tooltip="Data Exporter">
                      <a>
                        <Download />
                        Data Exporter
                      </a>
                    </SidebarMenuButton>
                 </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <div className="flex items-center gap-3 p-2">
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://placehold.co/40x40" alt="@shadcn" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <span className="text-sm font-medium">User</span>
                <span className="text-xs text-muted-foreground">
                  user@example.com
                </span>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="flex-1 p-6 md:p-8">
          <header className="flex items-center justify-between mb-6 md:hidden">
            <h1 className="text-2xl font-bold">RetailSim</h1>
            <SidebarTrigger />
          </header>
          {children}
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
