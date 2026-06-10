"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { clientNav, adminNav } from "@/lib/nav";

const EXACT = new Set(["/dashboard", "/admin"]);

/**
 * Compact horizontal nav shown below the topbar on small screens, where the
 * sidebar is hidden.
 */
export function MobileNav({ variant }: { variant: "client" | "admin" }) {
  const pathname = usePathname();
  const items = variant === "admin" ? adminNav : clientNav;

  // A single nav item (client) doesn't need a horizontal scroller.
  if (items.length <= 1) return null;

  return (
    <nav className="flex gap-1 overflow-x-auto border-b border-border bg-card px-2 py-2 lg:hidden">
      {items.map((item) => {
        const active = EXACT.has(item.href)
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              active
                ? "bg-secondary/10 text-secondary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <item.icon className="size-4" />
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}
