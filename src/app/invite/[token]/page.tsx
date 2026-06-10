import Link from "next/link";

import { Logo } from "@/components/logo";
import { createServiceClient } from "@/lib/supabase/admin";
import { InviteSignUp } from "./invite-signup";

export const metadata = { title: "Accept invite" };

export default async function InviteAcceptPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  // Visitor isn't authenticated yet → validate with the service client.
  const service = createServiceClient();
  const { data: invite } = await service
    .from("admin_invites")
    .select("*")
    .eq("token", token)
    .is("accepted_at", null)
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 p-6">
      <div className="mb-8">
        <Link href="/">
          <Logo />
        </Link>
      </div>

      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-sm">
        {!invite ? (
          <div className="text-center">
            <h1 className="text-xl font-bold">Invite not valid</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              This invite link is invalid, already used, or expired. Ask your
              team to send a new one.
            </p>
            <Link
              href="/sign-in"
              className="mt-4 inline-block text-sm font-medium text-secondary hover:underline"
            >
              Go to sign in
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold tracking-tight">
              Join the team
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              You were invited as <strong>{invite.email}</strong>. Create your
              account to get admin access.
            </p>
            <div className="mt-6">
              <InviteSignUp email={invite.email} token={token} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
