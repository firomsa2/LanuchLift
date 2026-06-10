import { PageHeader } from "@/components/dashboard/page-header";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { ClientIntake } from "@/lib/supabase/types";
import { RequestList, adminNameMap } from "./request-list";

export const metadata = { title: "Inbox" };

export default async function AdminInboxPage() {
  await requireRole("admin");

  const supabase = await createClient();
  const [{ data: intakes }, { data: admins }] = await Promise.all([
    // Inbox = work not yet delivered, newest first (the active queue).
    supabase
      .from("client_intakes")
      .select("*")
      .neq("status", "delivered")
      .order("created_at", { ascending: false })
      .returns<ClientIntake[]>(),
    supabase.from("profiles").select("id, full_name, email").eq("role", "admin"),
  ]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Inbox"
        description="Incoming client requests — open one to work it with the AI strategist."
      />
      <RequestList
        rows={intakes ?? []}
        adminNames={adminNameMap(admins ?? [])}
        emptyTitle="No open requests"
        emptyHint="When a client submits the onboarding form, it shows up here."
      />
    </div>
  );
}
