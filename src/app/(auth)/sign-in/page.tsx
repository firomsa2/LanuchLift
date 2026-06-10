"use client";

import { use } from "react";
import Link from "next/link";
import { useActionState } from "react";
import { AlertCircle, MailCheck } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/auth/submit-button";
import { GoogleButton } from "@/components/auth/google-button";
import { AuthDivider } from "@/components/auth/auth-divider";
import { signIn, type AuthState } from "../actions";

export default function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{
    redirect?: string;
    check_email?: string;
    error?: string;
  }>;
}) {
  const params = use(searchParams);
  const [state, formAction] = useActionState<AuthState, FormData>(signIn, null);

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Sign in to continue to your dashboard.
      </p>

      {params.check_email && (
        <div className="mt-6 flex items-start gap-2 rounded-lg border border-secondary/30 bg-secondary/10 p-3 text-sm text-foreground">
          <MailCheck className="mt-0.5 size-4 shrink-0 text-secondary" />
          Check your email to confirm your account, then sign in.
        </div>
      )}

      {params.error && (
        <div className="mt-6 flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          {params.error === "google"
            ? "Google sign-in couldn't start. Try again or use email."
            : "Sign-in failed. Please try again."}
        </div>
      )}

      <div className="mt-6">
        <GoogleButton redirectTo={params.redirect ?? ""} />
      </div>
      <AuthDivider />

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="redirect" value={params.redirect ?? ""} />

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
          />
        </div>

        {state?.error && (
          <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            {state.error}
          </div>
        )}

        <SubmitButton>Sign in</SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link href="/sign-up" className="font-medium text-secondary hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
