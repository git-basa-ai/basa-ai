import type { ReactNode } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";

export function AuthShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,208,87,0.45),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(77,116,255,0.18),_transparent_30%),linear-gradient(180deg,_#fffaf0,_#fff3dd)]" />
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md flex-col justify-center gap-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="font-heading text-foreground text-2xl font-semibold"
          >
            BasaAI
          </Link>
          <Badge variant="accent" className="gap-2">
            <Sparkles className="size-3.5" />
            Phase 01
          </Badge>
        </div>
        <div className="space-y-3">
          <h1 className="font-heading text-foreground text-4xl leading-tight">
            {title}
          </h1>
          <p className="text-base leading-7 text-slate-600">{description}</p>
        </div>
        {children}
      </div>
    </main>
  );
}
