import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";
import { MobileNav } from "@/components/dashboard/mobile-nav";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Middleware guards this route; fetch the user for display. Admins are
  // redirected to /admin by the page dispatcher, so this shell is the client's.
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const name = (user?.user_metadata?.full_name as string) ?? "";
  const email = user?.email ?? "";

  return (
    <div className="flex min-h-screen bg-muted/30">
      <Sidebar variant="client" />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar name={name} email={email} notifications={[]} />
        <MobileNav variant="client" />
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
