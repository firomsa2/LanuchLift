import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { AdminInvite } from "@/lib/supabase/types";
import { InviteForm } from "./invite-form";

export const metadata = { title: "Invite Team" };

export default async function InvitesPage() {
  await requireRole("admin");

  const supabase = await createClient();
  const { data: invites } = await supabase
    .from("admin_invites")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<AdminInvite[]>();

  const rows = invites ?? [];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Invite Team"
        description="Invite teammates to join as admins."
      />

      <Card>
        <CardHeader>
          <CardTitle>Send an invite</CardTitle>
          <CardDescription>
            They&apos;ll get a link to sign up as a team admin (expires in 7 days).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <InviteForm />
        </CardContent>
      </Card>

      {rows.length > 0 && (
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="text-base">Sent invites</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Sent</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((inv) => {
                  const expired =
                    !inv.accepted_at &&
                    new Date(inv.expires_at) < new Date();
                  return (
                    <TableRow key={inv.id}>
                      <TableCell className="font-medium">{inv.email}</TableCell>
                      <TableCell>
                        {inv.accepted_at ? (
                          <Badge variant="success">Accepted</Badge>
                        ) : expired ? (
                          <Badge variant="muted">Expired</Badge>
                        ) : (
                          <Badge variant="accent">Pending</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(inv.created_at).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
