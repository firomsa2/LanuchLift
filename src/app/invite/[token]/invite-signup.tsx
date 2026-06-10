"use client";

import { useActionState } from "react";
import { AlertCircle } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/auth/submit-button";
import { GoogleButton } from "@/components/auth/google-button";
import { AuthDivider } from "@/components/auth/auth-divider";
import { signUp, type AuthState } from "@/app/(auth)/actions";

/**
 * Sign-up form bound to an admin invite. Reuses the shared `signUp` action,
 * which elevates the new user to admin when a valid `invite_token` is present.
 */
export function InviteSignUp({
  email,
  token,
}: {
  email: string;
  token: string;
}) {
  const [state, formAction] = useActionState<AuthState, FormData>(signUp, null);

  return (
    <div>
      <GoogleButton inviteToken={token} />
      <AuthDivider />

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="invite_token" value={token} />

        <div className="space-y-2">
          <Label htmlFor="full_name">Full name</Label>
          <Input id="full_name" name="full_name" required autoComplete="name" />
        </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          defaultValue={email}
          readOnly
          autoComplete="email"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
        />
      </div>

      {state?.error && (
        <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          {state.error}
        </div>
      )}

        <SubmitButton>Create admin account</SubmitButton>
      </form>
    </div>
  );
}
