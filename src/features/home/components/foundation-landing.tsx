import Link from "next/link";
import {
  ArrowRight,
  Rocket,
  ShieldCheck,
  TabletSmartphone,
} from "lucide-react";

import { ConnectionStatus } from "@/components/system/connection-status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { foundationChecks, phaseOneTracks, roleRoutes } from "@/lib/site";

const icons = [Rocket, ShieldCheck, TabletSmartphone];

export function FoundationLanding() {
  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(255,208,87,0.45),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(77,116,255,0.2),_transparent_28%),linear-gradient(180deg,_#fffdf5,_#fff7e7_55%,_#fff0d8)]" />
      <section className="mx-auto flex min-h-screen w-full max-w-[var(--shell-max-width)] flex-col gap-8 px-4 py-6 sm:px-6 lg:py-8">
        <header className="flex items-center justify-between gap-3">
          <div>
            <p className="font-heading text-foreground text-2xl font-semibold">
              BasaAI
            </p>
            <p className="text-sm text-slate-600">
              Child-first literacy PWA foundation
            </p>
          </div>
          <ConnectionStatus />
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="overflow-hidden border-none bg-transparent shadow-none">
            <CardContent className="rounded-[32px] border border-white/55 bg-white/72 p-6 shadow-[var(--shadow-card)] backdrop-blur-xl sm:p-8">
              <Badge variant="accent" className="mb-4">
                Mobile-first Phase 01
              </Badge>
              <div className="space-y-4">
                <h1 className="font-heading text-foreground max-w-xl text-4xl leading-tight sm:text-5xl">
                  Build a safer, warmer reading app before layering complex
                  learning tools.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">
                  This foundation shell sets up role-aware routes, a playful
                  learner-facing visual language, an installable PWA baseline,
                  and a backend health service.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/sign-in">
                    Open auth shell
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/learner">Preview learner route</Link>
                </Button>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {foundationChecks.map((item) => (
                  <div
                    key={item}
                    className="border-border rounded-[24px] border bg-white/75 px-4 py-3 text-sm leading-6 text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-950 text-white">
            <CardHeader>
              <CardTitle className="text-white">Phase 01 tracks</CardTitle>
              <CardDescription className="text-slate-300">
                Foundation work has to stay vertical enough to support real
                slices next.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {phaseOneTracks.map((track, index) => {
                const Icon = icons[index];
                return (
                  <div
                    key={track.title}
                    className="rounded-[24px] border border-white/10 bg-white/6 p-4"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex size-11 items-center justify-center rounded-full bg-white/10">
                        <Icon className="text-accent size-5" />
                      </div>
                      <div>
                        <p className="font-heading text-lg">{track.title}</p>
                        <p className="text-xs tracking-[0.2em] text-slate-400 uppercase">
                          {track.badge}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm leading-6 text-slate-300">
                      {track.description}
                    </p>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        <section className="space-y-4">
          <div>
            <h2 className="font-heading text-foreground text-2xl">
              Role routes ready
            </h2>
            <p className="text-sm leading-6 text-slate-600">
              Each role now has a stable path and shell to support Phase 02 and
              beyond.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {roleRoutes.map((route) => (
              <Card key={route.href} className="h-full">
                <CardHeader>
                  <Badge className={route.tone}>{route.label}</Badge>
                  <CardTitle>{route.label} workspace</CardTitle>
                  <CardDescription>{route.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={route.href}>Preview route</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
