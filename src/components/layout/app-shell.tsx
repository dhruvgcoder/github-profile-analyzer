"use client";

import { Sidebar } from "./sidebar";
import { Navbar } from "./navbar";
import { ReactNode, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLanding = pathname === "/";
  const [collapsed, setCollapsed] = useState(false);

  if (isLanding) {
    return (
      <div className="min-h-screen bg-background relative overflow-hidden">
        {/* Shared Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800d_1px,transparent_1px),linear-gradient(to_bottom,#8080800d_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] pointer-events-none" />

        {/* Shared Soft Backdrop Gradients */}
        <div className="absolute top-[-10%] right-[-10%] w-[35vw] h-[35vw] min-w-[300px] max-w-[500px] rounded-full bg-gradient-to-tr from-blue-400/8 to-indigo-400/8 dark:from-blue-600/5 dark:to-indigo-600/5 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[20%] w-[35vw] h-[35vw] min-w-[300px] max-w-[500px] rounded-full bg-gradient-to-br from-teal-400/8 to-purple-400/8 dark:from-teal-600/5 dark:to-purple-600/5 blur-[100px] pointer-events-none" />

        <div className="relative z-10">{children}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Shared Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800d_1px,transparent_1px),linear-gradient(to_bottom,#8080800d_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] pointer-events-none" />

      {/* Shared Soft Backdrop Gradients */}
      <div className="absolute top-[-10%] right-[-10%] w-[35vw] h-[35vw] min-w-[300px] max-w-[500px] rounded-full bg-gradient-to-tr from-blue-400/8 to-indigo-400/8 dark:from-blue-600/5 dark:to-indigo-600/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[20%] w-[35vw] h-[35vw] min-w-[300px] max-w-[500px] rounded-full bg-gradient-to-br from-teal-400/8 to-purple-400/8 dark:from-teal-600/5 dark:to-purple-600/5 blur-[100px] pointer-events-none" />

      <Sidebar collapsed={collapsed} />
      <div className={cn("transition-all duration-300 relative z-10", collapsed ? "sm:pl-16" : "sm:pl-56")}>
        <Navbar collapsed={collapsed} setCollapsed={setCollapsed} />
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
