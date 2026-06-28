"use client";

import { useTheme } from "@/components/providers/theme-provider";
import { Button } from "@/components/ui/button";
import { Moon, Sun, GitBranch, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

interface NavbarProps {
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
}

export function Navbar({ collapsed, setCollapsed }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-20 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="flex h-14 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          {/* Desktop Collapse Toggle Button */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:flex h-9 w-9 rounded-lg border bg-background/50 hover:bg-muted"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </Button>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 sm:hidden"
          >
            <div className="w-7 h-7 rounded-lg bg-foreground text-background flex items-center justify-center">
              <GitBranch className="w-3.5 h-3.5" />
            </div>
            <span className="font-semibold text-sm">GitProfile</span>
          </Link>
        </div>

        <div className="flex-1 sm:flex-initial" />

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
