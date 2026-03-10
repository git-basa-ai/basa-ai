import Link from "next/link";
import { CloudOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,_#fffaf0,_#fff2dd)] px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="items-center text-center">
          <div className="bg-primary/15 text-primary flex size-16 items-center justify-center rounded-full">
            <CloudOff className="size-7" />
          </div>
          <CardTitle className="text-center">You are offline</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          <p className="text-sm leading-6 text-slate-600">
            The PWA shell is still available. When connectivity returns, go back
            to the home screen and continue from there.
          </p>
          <Button asChild className="w-full">
            <Link href="/">Return to home</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
