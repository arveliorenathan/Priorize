"use client";

import { usePathname, useRouter } from "next/navigation";
import { AppSidebar } from "@/components/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { signOut, useSession } from "next-auth/react";
import AppSkeleton from "@/components/app-loading";

function getPageTitle(pathname: string) {
  switch (pathname) {
    case "/weekly":
      return "Weekly Schedule";
    case "/task":
      return "Task Management";
    default:
      return "";
  }
}

export default function Layout({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return <AppSkeleton />;
  }
  return (
    <SidebarProvider>
      <div className="flex w-full min-h-screen">
        {/* Sidebar */}
        <AppSidebar />

        {/* Main Area */}
        <div className="flex flex-col w-full">
          {/* Navbar */}
          <div className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-primary text-primary-foreground shadow-sm">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="text-primary-foreground hover:text-primary-foreground/80" />
              <span className="text-xl font-medium">{pageTitle}</span>
            </div>

            {/* Right: Welcome Text + Avatar */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-sm opacity-80">Welcome back,</span>
                <span className="text-base font-medium">{session?.user.username}</span>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  {/* Avatar dengan background putih + border biru dongker */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full h-12 w-12 overflow-hidden p-0 hover:bg-primary-foreground/10 transition-colors">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="https://github.com/octocat.png" />
                      <AvatarFallback className="bg-card text-foreground font-medium border border-primary">
                        {session?.user.username?.[0]?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40 bg-card text-foreground border">
                  <DropdownMenuItem
                    className="w-full flex items-center gap-2 cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
                    onClick={() => signOut({ callbackUrl: "/login" })}>
                    <LogOut className="h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Separator */}
          <Separator />

          {/* Page Content */}
          <main className="p-6">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
