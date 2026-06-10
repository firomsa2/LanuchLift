import { NextResponse, type NextRequest } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { maybeElevateToAdmin } from "@/lib/auth";

/**
 * OAuth (Google) / email-confirmation callback. Supabase redirects here with a
 * `code` we exchange for a session. For OAuth sign-ups — which skip the
 * email/password signUp action — we run the same admin-elevation check here
 * (allowlist or invite token), then send the user to the dashboard dispatcher.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const inviteToken = searchParams.get("invite_token") ?? "";
  const next = searchParams.get("redirect") || "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user?.email) {
        try {
          await maybeElevateToAdmin(user.id, user.email, inviteToken);
        } catch (e) {
          console.error("OAuth role elevation failed:", e);
        }
      }
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/sign-in?error=auth`);
}
