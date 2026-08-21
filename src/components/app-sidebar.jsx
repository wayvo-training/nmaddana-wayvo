"use client";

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

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {
  ChevronDown,
  LayoutDashboard,
  ListTodo,
  Folder,
  Settings,
  LayoutGrid,
  ChartLine,
  Bug,
  User,
  Table2,
} from "lucide-react";

import Link from "next/link";

export function AppSidebar() {
  return (
    <Sidebar className="border-r border-slate-200 bg-white">

      {/* Header */}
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

              {/* ==================== */}
              {/* Dashboard */}
              {/* ==================== */}

              <SidebarMenuItem>

                <SidebarMenuButton
                  asChild
                  className="
                    h-11 rounded-lg px-3
                    text-slate-600
                    transition-all duration-200
                    hover:bg-slate-100
                    hover:text-slate-900
                    
                  "
                >
                  <Link href="/" className="flex flex col">
                    <LayoutDashboard className="mr-2 h-5 w-5" />
                    <span className="font-medium">
                      Dashboard
                    </span>
                  </Link>
                </SidebarMenuButton>

              </SidebarMenuItem>


              {/* ==================== */}
              {/* Tasks */}
              {/* ==================== */}

              <Collapsible
                defaultOpen
                className="group/collapsible"
              >

                <SidebarMenuItem>

                  {/* Tasks button */}
                  <CollapsibleTrigger asChild>

                    <SidebarMenuButton
                      className="
                        h-11 rounded-lg px-3
                        text-slate-600
                        transition-all duration-200
                        hover:bg-slate-100
                        hover:text-slate-900
                      "
                    >

                      <LayoutGrid className="mr-2 h-5 w-5 flex flex-col" />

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

                    </SidebarMenuButton>

                  </CollapsibleTrigger>


                  {/* Tasks submenu */}
                  <CollapsibleContent
                    className="
                      mt-1
                      overflow-hidden
                      data-[state=closed]:animate-accordion-up
                      data-[state=open]:animate-accordion-down
                      pl-2
                    "
                  >

                    <SidebarMenu className="ml-5 border-l border-slate-200 pl-3">


                      {/* ==================== */}
                      {/* Cards */}
                      {/* ==================== */}

                      <SidebarMenuItem>

                        <SidebarMenuButton
                          asChild
                          className="
                            h-9 rounded-md
                            text-sm text-slate-500
                            hover:bg-slate-100
                            hover:text-slate-900
                          "
                        >

                          <Link href="/cards" className="flex flex-row gap-2">

                            <ListTodo className="mr-2 h-4 w-4" />

                            <span>
                              Cards
                            </span>

                          </Link>

                        </SidebarMenuButton>

                      </SidebarMenuItem>


                      {/* ==================== */}
                      {/* Charts */}
                      {/* ==================== */}

                      <SidebarMenuItem>

                        <SidebarMenuButton
                          asChild
                          className="
                            h-9 rounded-md
                            text-sm text-slate-500
                            hover:bg-slate-100
                            hover:text-slate-900
                          "
                        >

                          <Link href="/visitor-charts" className="flex flex-row gap-2">

                            <ChartLine className="mr-2 h-4 w-4" />

                            <span>
                            Visitor Charts
                            </span>

                          </Link>

                        </SidebarMenuButton>

                      </SidebarMenuItem>


                      {/* ==================== */}
                      {/* Bug Report */}
                      {/* ==================== */}

                      <SidebarMenuItem>

                        <SidebarMenuButton
                          asChild
                          className="
                            h-9 rounded-md
                            text-sm text-slate-500
                            hover:bg-slate-100
                            hover:text-slate-900
                          "
                        >

                          <Link href="/bug-report" className="flex flex-row gap-2">

                            <Bug className="mr-2 h-4 w-4" />

                            <span>
                              Bug Report
                            </span>

                          </Link>

                        </SidebarMenuButton>

                      </SidebarMenuItem>


                      {/* ==================== */}
                      {/* Data Table */}
                      {/* ==================== */}

                      <SidebarMenuItem>

                        <SidebarMenuButton
                          asChild
                          className="
                            h-9 rounded-md
                            text-sm text-slate-500
                            hover:bg-slate-100
                            hover:text-slate-900
                          "
                        >

                        <Link
  href="/data-table"
  className="flex flex-row gap-2"
>
  <Table2 className="mr-2 h-4 w-4" />

  <span>
    Data Table
  </span>
</Link>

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