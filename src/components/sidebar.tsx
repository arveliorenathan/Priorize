import { CalendarDays, ListCheck } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";

const items = [
  {
    title: "Weekly Planner",
    url: "/weekly",
    icon: CalendarDays,
  },
  {
    title: "Task Management",
    url: "/task",
    icon: ListCheck,
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="bg-sidebar text-sidebar-foreground border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border p-6">
        <span className="text-2xl font-bold tracking-wide">Priorize</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton variant="default" className="px-4 py-6 border transition">
                    <Link href={item.url} className="w-full flex items-center gap-4 rounded-md ">
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t flex justify-end">
        <span className="text-sm ">
          &copy; {new Date().getFullYear()} Priorize. All rights reserved.
        </span>
      </SidebarFooter>
    </Sidebar>
  );
}
