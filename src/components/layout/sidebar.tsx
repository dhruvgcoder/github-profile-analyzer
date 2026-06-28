"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Home,
  Search,
  Users,
  BarChart3,
  GitBranch,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/search", label: "Search User", icon: Search },
  { href: "/users", label: "Profiles", icon: Users },
];

interface SidebarProps {
  collapsed: boolean;
}

export function Sidebar({ collapsed }: SidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => pathname.startsWith(href);

  const getNavContent = (isCollapsed: boolean) => (
    <div className="flex flex-col h-full">
      <div className={cn("p-4", isCollapsed ? "flex justify-center" : "sm:p-6")}>
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-foreground text-background flex items-center justify-center shrink-0">
            <GitBranch className="w-4 h-4" />
          </div>
          {!isCollapsed && (
            <span className="font-semibold text-sm hidden sm:inline">
              GitProfile
            </span>
          )}
        </Link>
      </div>

      <nav className={cn("flex-1 px-2 space-y-1", isCollapsed ? "pt-2" : "sm:px-3")}>
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
            <span
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive(item.href)
                  ? "bg-primary/10 text-primary dark:bg-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted",
                isCollapsed && "justify-center px-0"
              )}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {!isCollapsed && <span className="hidden sm:inline">{item.label}</span>}
            </span>
          </Link>
        ))}
      </nav>

      <div className="p-3 sm:p-4 border-t">
        <Link href="/" onClick={() => setMobileOpen(false)}>
          <span
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
              pathname === "/"
                ? "bg-primary/10 text-primary dark:bg-primary/20"
                : "text-muted-foreground hover:text-foreground hover:bg-muted",
              isCollapsed && "justify-center px-0"
            )}
          >
            <Home className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span className="hidden sm:inline">Home</span>}
          </span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 sm:hidden"
      >
        {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </Button>

      <aside className={cn(
        "hidden sm:flex flex-col border-r bg-card/60 backdrop-blur-md fixed inset-y-0 left-0 z-30 transition-all duration-300",
        collapsed ? "w-16" : "w-56"
      )}>
        {getNavContent(collapsed)}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 z-40 w-64 bg-card/85 backdrop-blur-lg border-r sm:hidden"
          >
            {getNavContent(false)}
          </motion.aside>
        )}
      </AnimatePresence>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 sm:hidden"
        />
      )}
    </>
  );
}
