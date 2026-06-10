import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { UserMenu } from "@/components/dashboard/user-menu";
import { NotificationsMenu } from "@/components/dashboard/notifications-menu";
import type { Notification } from "@/lib/supabase/types";

export function Topbar({
  name,
  email,
  notifications,
}: {
  name: string;
  email: string;
  notifications: Notification[];
}) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/80 px-4 backdrop-blur md:px-6">
      <div className="relative flex-1 md:max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search…"
          className="pl-9"
          aria-label="Search"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <NotificationsMenu notifications={notifications} />
        <UserMenu name={name} email={email} />
      </div>
    </header>
  );
}
