"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { clientNav, adminNav } from "@/lib/nav";
import { Logo } from "@/components/logo";

// Index routes that should match exactly, not by prefix.
const EXACT = new Set(["/dashboard", "/admin"]);

export function Sidebar({ variant }: { variant: "client" | "admin" }) {
  const pathname = usePathname();
  const items = variant === "admin" ? adminNav : clientNav;

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-primary text-primary-foreground lg:flex">
      <div className="flex h-16 items-center border-b border-white/10 px-6">
        <Link href="/" aria-label="Home">
          <Logo variant="light" />
        </Link>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {items.map((item) => {
          const active = EXACT.has(item.href)
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-secondary text-secondary-foreground"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon className="size-4 shrink-0" />
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-lg bg-white/5 p-4">
          <p className="text-sm font-semibold text-white">
            From Launch Day to First Customer
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Our team is on it — track every step here.
          </p>
        </div>
      </div>
    </aside>
  );
}
