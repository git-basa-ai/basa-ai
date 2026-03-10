import { BookOpen, ChartBar, Shield, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const iconMap = {
  learner: BookOpen,
  teacher: Users,
  coordinator: ChartBar,
  admin: Shield,
} as const;

const toneMap = {
  learner: "bg-primary/15 text-primary",
  teacher: "bg-teacher/15 text-teacher",
  coordinator: "bg-coordinator/15 text-coordinator",
  admin: "bg-admin/15 text-admin",
} as const;

export function RolePreviewPage({
  role,
  title,
  summary,
  checkpoints,
}: {
  role: keyof typeof iconMap;
  title: string;
  summary: string;
  checkpoints: string[];
}) {
  const Icon = iconMap[role];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="overflow-hidden">
        <CardContent className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge className={toneMap[role]}>{role}</Badge>
            <div className="bg-surface-muted text-primary flex size-12 items-center justify-center rounded-full">
              <Icon className="size-5" />
            </div>
          </div>
          <div className="space-y-3">
            <h1 className="font-heading text-foreground text-3xl leading-tight sm:text-4xl">
              {title}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-700">
              {summary}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {checkpoints.map((item) => (
              <div
                key={item}
                className="border-border bg-surface-muted/70 rounded-[24px] border px-4 py-4 text-sm leading-6 text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-950 text-white">
        <CardHeader>
          <CardTitle className="text-white">Foundation notes</CardTitle>
          <CardDescription className="text-slate-300">
            This route exists now so Phase 02 can layer real protection and
            navigation.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="rounded-[24px] border border-white/10 bg-white/8 p-4">
            <p className="text-sm leading-6 text-slate-300">
              Keep this shell mobile-first. Add dense layout only after the
              primary phone view works cleanly.
            </p>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-white/8 p-4">
            <p className="text-sm leading-6 text-slate-300">
              Phase 01 focuses on stable layouts, shared components, and visible
              system states, not final workflows.
            </p>
          </div>
          <Button variant="secondary" className="w-full">
            Foundation route active
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
