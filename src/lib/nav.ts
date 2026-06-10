import {
  LayoutDashboard,
  Inbox,
  Briefcase,
  Users,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  description: string;
};

/**
 * Client navigation — a client only sees their status tracker. The done-for-you
 * service does the rest; they don't operate anything.
 */
export const clientNav: NavItem[] = [
  {
    title: "My Plan",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Track your team's progress to customer #1.",
  },
];

/**
 * Admin/team navigation — everything centers on working incoming client
 * requests. Opening a request leads to its workspace (steps + AI agent), so
 * the old standalone tool pages are no longer top-level nav.
 */
export const adminNav: NavItem[] = [
  {
    title: "Inbox",
    href: "/admin",
    icon: Inbox,
    description: "New & unassigned client requests.",
  },
  {
    title: "My Work",
    href: "/admin/my-work",
    icon: Briefcase,
    description: "Requests assigned to you.",
  },
  {
    title: "All Clients",
    href: "/admin/clients",
    icon: Users,
    description: "Every client request.",
  },
  {
    title: "Invite Team",
    href: "/admin/invites",
    icon: UserPlus,
    description: "Invite teammates as admins.",
  },
];
