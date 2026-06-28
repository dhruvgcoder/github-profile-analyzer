"use client";

import { ReactNode } from "react";
import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";
import { ToasterProvider } from "./toaster-provider";
import { AppShell } from "@/components/layout/app-shell";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <AppShell>{children}</AppShell>
        <ToasterProvider />
      </ThemeProvider>
    </QueryProvider>
  );
}
