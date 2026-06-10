"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { maybeElevateToAdmin } from "@/lib/auth";

export type AuthState = { error: string } | null;

/**
 * Start the Google OAuth flow. Supabase returns a URL we redirect the browser
 * to; Google sends the user back to /auth/callback with a code. An optional
 * invite token is threaded through `next` so the callback can honor it.
 */
export async function signInWithGoogle(formData: FormData): Promise<void> {
  const inviteToken = String(formData.get("invite_token") ?? "");
  const redirectParam = String(formData.get("redirect") ?? "");

  const supabase = await createClient();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  // Forward intent to the callback: where to land + any invite token.
  const next = new URLSearchParams();
  if (redirectParam) next.set("redirect", redirectParam);
  if (inviteToken) next.set("invite_token", inviteToken);
  const callback =
    `${appUrl}/auth/callback` +
    (next.toString() ? `?${next.toString()}` : "");

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: callback },
  });

  if (error || !data.url) {
    redirect("/sign-in?error=google");
  }
  redirect(data.url);
}

/**
 * Email/password sign-in. Returns an error string for the form to display,
 * or redirects into the dashboard on success.
 */
export async function signIn(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const redirectTo = String(formData.get("redirect") ?? "/dashboard");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) return { error: error.message };

  revalidatePath("/", "layout");
  redirect(redirectTo || "/dashboard");
}

/**
 * Email/password sign-up. The DB trigger `handle_new_user` creates the
 * profile + default pipeline stages automatically. If email confirmation is
 * off (default in our config), the user is signed in immediately.
 */
export async function signUp(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const fullName = String(formData.get("full_name") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const inviteToken = String(formData.get("invite_token") ?? "");

  if (password.length < 6)
    return { error: "Password must be at least 6 characters." };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });

  if (error) return { error: error.message };

  // Best-effort role elevation (allowlist or invite). Never blocks signup.
  if (data.user) {
    try {
      await maybeElevateToAdmin(data.user.id, email, inviteToken);
    } catch (e) {
      console.error("Role elevation failed:", e);
    }
  }

  // Email confirmation enabled → no session yet; tell the user to check inbox.
  if (data.user && !data.session) {
    redirect("/sign-in?check_email=1");
  }

  revalidatePath("/", "layout");
  // The /dashboard server component dispatches by role (admin → /admin,
  // client without intake → /onboarding, client with intake → tracker).
  redirect("/dashboard");
}
