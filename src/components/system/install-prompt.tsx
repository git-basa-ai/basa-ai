"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export function InstallPrompt() {
  const [promptEvent, setPromptEvent] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone;

    if (isStandalone) {
      return;
    }

    const handlePrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handlePrompt);
    return () =>
      window.removeEventListener("beforeinstallprompt", handlePrompt);
  }, []);

  if (!promptEvent || dismissed) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 px-4">
      <Card className="pointer-events-auto mx-auto flex w-full max-w-md items-center gap-3 rounded-[28px] bg-white/95 p-3 shadow-[var(--shadow-card)]">
        <div className="bg-primary/15 text-primary flex size-12 shrink-0 items-center justify-center rounded-full">
          <Download className="size-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-foreground text-sm font-semibold">
            Install BasaAI
          </p>
          <p className="text-xs leading-5 text-slate-600">
            Save the app to a tablet or phone for faster classroom access.
          </p>
        </div>
        <Button
          size="sm"
          onClick={async () => {
            await promptEvent.prompt();
            await promptEvent.userChoice;
            setPromptEvent(null);
          }}
        >
          Install
        </Button>
        <button
          type="button"
          className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss install prompt"
        >
          <X className="size-4" />
        </button>
      </Card>
    </div>
  );
}
