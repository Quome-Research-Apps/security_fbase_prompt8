 "use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Building,
  FileText,
  Home,
  LayoutGrid,
  Users,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/properties", label: "Properties", icon: Building },
  { href: "/tenants", label: "Tenants", icon: Users },
  { href: "/documents", label: "Documents", icon: FileText },
  { href: "/analytics", label: "AI Analytics", icon: Bot },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="shrink-0" asChild>
            <Link href="/dashboard">
              <Home />
            </Link>
          </Button>
          <div
            className={cn(
              "flex flex-col duration-200",
              state === "collapsed" && "opacity-0 invisible"
            )}
          >
            <h2 className="font-bold text-lg font-headline">Portfolio Command</h2>
          </div>
          <div className="flex-1" />
          <SidebarTrigger className="ml-auto" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map(({ href, label, icon: Icon }) => (
            <SidebarMenuItem key={href}>
              <Button
                asChild
                variant={pathname.startsWith(href) ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  state === "collapsed" && "justify-center"
                )}
              >
                <Link href={href}>
                  <Icon className="size-4 mr-2" />
                  <span
                    className={cn(
                      "duration-200",
                      state === "collapsed" && "opacity-0"
                    )}
                  >
                    {label}
                  </span>
                </Link>
              </Button>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
