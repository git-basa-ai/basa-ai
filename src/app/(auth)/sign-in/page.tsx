import Link from "next/link";

import { AuthShell } from "@/components/shells/auth-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SignInPage() {
  return (
    <AuthShell
      title="Sign in shell"
      description="Phase 01 only establishes the auth layout and touch-first form treatment. Real authentication arrives in Phase 02."
    >
      <Card>
        <CardHeader>
          <Badge variant="outline" className="w-fit">
            Auth shell ready
          </Badge>
          <CardTitle>Welcome back</CardTitle>
          <CardDescription>
            Use this page as the baseline for learner, teacher, coordinator, and
            admin sign-in.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Email or school ID
            <Input placeholder="teacher@basa.ai" />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Password
            <Input type="password" placeholder="••••••••" />
          </label>
        </CardContent>
        <CardFooter className="flex-col gap-3">
          <Button className="w-full">Continue</Button>
          <Button asChild variant="outline" className="w-full">
            <Link href="/">Back to foundation overview</Link>
          </Button>
        </CardFooter>
      </Card>
    </AuthShell>
  );
}
