"use client";

import Link from "next/link";
import {
  Bug,
  ChartLine,
  ChevronDown,
  LayoutDashboard,
  LayoutGrid,
  ListTodo,
  Table2,
} from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  return (
    <Sidebar className="border-r border-slate-200 bg-white">
      <div className="flex h-16 items-center border-b border-slate-200 px-5">
        <h1 className="text-xl font-bold tracking-tight text-slate-800">
          Wayvo
        </h1>
      </div>

      <SidebarContent className="bg-white">
        <SidebarGroup className="px-3 py-5">
          <SidebarGroupLabel className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Main Menu
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              <SidebarMenuItem>
                <SidebarMenuButton
                  render={<Link href="/" />}
                  className="
                    h-11 rounded-lg px-3
                    text-slate-600
                    transition-all duration-200
                    hover:bg-slate-100
                    hover:text-slate-900
                  "
                >
                  <LayoutDashboard className="h-5 w-5" />
                  <span className="font-medium">
                    Dashboard
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <Collapsible
                defaultOpen
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger
                    render={
                      <SidebarMenuButton
                        className="
                          h-11 rounded-lg px-3
                          text-slate-600
                          transition-all duration-200
                          hover:bg-slate-100
                          hover:text-slate-900
                        "
                      />
                    }
                  >
                    <LayoutGrid className="h-5 w-5" />

                    <span className="font-medium">
                      Tasks
                    </span>

                    <ChevronDown
                      className="
                        ml-auto h-4 w-4
                        transition-transform duration-200
                        group-data-[state=open]/collapsible:rotate-180
                      "
                    />
                  </CollapsibleTrigger>

                  <CollapsibleContent className="mt-1 overflow-hidden pl-2">
                    <SidebarMenu className="ml-5 border-l border-slate-200 pl-3">
                      <SidebarMenuItem>
                        <SidebarMenuButton
                          render={
                            <Link href="/cards" />
                          }
                          className="
                            h-9 rounded-md
                            text-sm text-slate-500
                            hover:bg-slate-100
                            hover:text-slate-900
                          "
                        >
                          <ListTodo className="h-4 w-4" />
                          <span>Cards</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>

                      <SidebarMenuItem>
                        <SidebarMenuButton
                          render={
                            <Link href="/visitor-charts" />
                          }
                          className="
                            h-9 rounded-md
                            text-sm text-slate-500
                            hover:bg-slate-100
                            hover:text-slate-900
                          "
                        >
                          <ChartLine className="h-4 w-4" />

                          <span>
                            Visitor Charts
                          </span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>

                      <SidebarMenuItem>
                        <SidebarMenuButton
                          render={
                            <Link href="/bug-report" />
                          }
                          className="
                            h-9 rounded-md
                            text-sm text-slate-500
                            hover:bg-slate-100
                            hover:text-slate-900
                          "
                        >
                          <Bug className="h-4 w-4" />
                          <span>Bug Report</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>

                      <SidebarMenuItem>
                        <SidebarMenuButton
                          render={
                            <Link href="/data-table" />
                          }
                          className="
                            h-9 rounded-md
                            text-sm text-slate-500
                            hover:bg-slate-100
                            hover:text-slate-900
                          "
                        >
                          <Table2 className="h-4 w-4" />
                          <span>Data Table</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}