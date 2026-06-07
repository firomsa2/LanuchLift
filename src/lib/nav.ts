import {
  LayoutDashboard,
  Package,
  Target,
  Compass,
  Send,
  Users,
  KanbanSquare,
  Gift,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  description: string;
};

/**
 * Dashboard modules — mirrors the "Dashboard Structure" section of the
 * product spec. Order matches the founder's weekly workflow.
 */
export const dashboardNav: NavItem[] = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Quick view of your acquisition progress.",
  },
  {
    title: "Product Profile",
    href: "/dashboard/product",
    icon: Package,
    description: "Tell us about your product so we can position it.",
  },
  {
    title: "ICP Builder",
    href: "/dashboard/icp",
    icon: Target,
    description: "Define your ideal customer profile.",
  },
  {
    title: "Customer Discovery",
    href: "/dashboard/discovery",
    icon: Compass,
    description: "Find where your customers already hang out.",
  },
  {
    title: "Outreach Generator",
    href: "/dashboard/outreach",
    icon: Send,
    description: "Generate cold email, DM, and community campaigns.",
  },
  {
    title: "Lead Management",
    href: "/dashboard/leads",
    icon: Users,
    description: "Store, tag, and track every prospect.",
  },
  {
    title: "CRM Pipeline",
    href: "/dashboard/pipeline",
    icon: KanbanSquare,
    description: "Drag prospects from new lead to paying customer.",
  },
  {
    title: "Referrals",
    href: "/dashboard/referrals",
    icon: Gift,
    description: "Invite founders and earn rewards.",
  },
];
