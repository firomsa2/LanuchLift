"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { markNotificationsRead } from "@/app/admin/actions";
import type { Notification } from "@/lib/supabase/types";

export function NotificationsMenu({
  notifications,
}: {
  notifications: Notification[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const unread = notifications.filter((n) => !n.read_at).length;

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function toggle() {
    const next = !open;
    setOpen(next);
    if (next && unread > 0) markNotificationsRead();
  }

  return (
    <div className="relative" ref={ref}>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Notifications"
        onClick={toggle}
        className="relative"
      >
        <Bell className="size-4" />
        {unread > 0 && (
          <span className="absolute right-1.5 top-1.5 grid size-4 place-items-center rounded-full bg-secondary text-[9px] font-bold text-secondary-foreground">
            {unread}
          </span>
        )}
      </Button>

      <div
        className={cn(
          "absolute right-0 mt-2 w-80 overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-lg",
          open ? "block" : "hidden"
        )}
      >
        <div className="border-b border-border px-3 py-2.5 text-sm font-medium">
          Notifications
        </div>
        <div className="max-h-80 overflow-y-auto">
          {notifications.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              You&apos;re all caught up.
            </p>
          ) : (
            notifications.map((n) => {
              const productName =
                (n.payload?.product_name as string) ?? "a client";
              const intakeId = n.payload?.intake_id as string | undefined;
              const body = (
                <div
                  className={cn(
                    "border-b border-border px-3 py-2.5 text-sm last:border-0",
                    !n.read_at && "bg-secondary/5"
                  )}
                >
                  <p className="font-medium">New intake: {productName}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(n.created_at).toLocaleString()}
                  </p>
                </div>
              );
              return intakeId ? (
                <Link key={n.id} href={`/admin/intakes/${intakeId}`}>
                  {body}
                </Link>
              ) : (
                <div key={n.id}>{body}</div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
