"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ConnectionStatus } from "@/components/system/connection-status";
import { Button } from "@/components/ui/button";
import { roleRoutes } from "@/lib/site";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_rgba(255,255,255,0.72),_rgba(255,250,240,0.92))]">
      <header className="border-border sticky top-0 z-30 border-b bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[var(--shell-max-width)] flex-col gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="font-heading text-foreground text-2xl font-semibold"
            >
              BasaAI
            </Link>
            <ConnectionStatus />
          </div>
          <nav className="flex gap-2 overflow-x-auto pb-1">
            {roleRoutes.map((route) => (
              <Button
                key={route.href}
                asChild
                size="sm"
                variant={pathname === route.href ? "default" : "outline"}
                className={cn(
                  "shrink-0",
                  pathname === route.href && "pointer-events-none",
                )}
              >
                <Link href={route.href}>{route.label}</Link>
              </Button>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[var(--shell-max-width)] px-4 py-6 sm:px-6">
        {children}
      </main>
    </div>
  );
}
