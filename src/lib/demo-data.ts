/**
 * Demo data for the dashboard UI. This stands in for Supabase queries until
 * auth + the data layer are wired. When ready, replace each import site with a
 * Supabase call (see src/lib/supabase) — the shapes already match src/lib/supabase/types.
 *
 * Themed around the spec's example product: an AI Resume Builder.
 */
import type {
  Prospect,
  ProspectStatus,
  Campaign,
  DiscoveryChannel,
} from "@/lib/supabase/types";

export const demoProduct = {
  name: "ResumeAI",
  website_url: "https://resumeai.example.com",
  description:
    "AI-powered resume builder that turns a rough work history into a polished, ATS-ready resume in minutes.",
  industry: "HR Tech / Careers",
  pricing_model: "subscription" as const,
  monthly_price: 12,
  target_market: "Job seekers and career changers",
  competitors: ["Teal", "Rezi", "Kickresume"],
  launch_date: "2026-05-01",
};

export const demoIcp = {
  persona: "Recent grads & early-career professionals applying to many roles",
  industry: "Tech, finance, and consulting hiring funnels",
  job_titles: ["Job Seeker", "Recent Graduate", "Career Coach", "Recruiter"],
  company_sizes: ["Individuals", "1–10 (coaching practices)"],
  geographies: ["United States", "Canada", "United Kingdom"],
  pain_points: [
    "Resume creation is slow and intimidating",
    "Unsure how to pass ATS filters",
    "No feedback on what recruiters want",
  ],
  desired_outcomes: [
    "More interview callbacks",
    "A polished resume in minutes",
    "Confidence applying to better roles",
  ],
};

export const demoLeadSources: {
  channel: DiscoveryChannel;
  title: string;
  items: { label: string; hint: string }[];
}[] = [
  {
    channel: "linkedin",
    title: "LinkedIn",
    items: [
      { label: "Career Coach", hint: "Job title search" },
      { label: "University Career Services", hint: "Job title search" },
      { label: '"open to work" + "new grad"', hint: "Keyword search" },
    ],
  },
  {
    channel: "reddit",
    title: "Reddit",
    items: [
      { label: "r/resumes", hint: "485k members" },
      { label: "r/jobs", hint: "1.3M members" },
      { label: "r/cscareerquestions", hint: "1.1M members" },
    ],
  },
  {
    channel: "twitter",
    title: "Twitter / X",
    items: [
      { label: "#jobsearch", hint: "Keyword" },
      { label: "#hiring + resume", hint: "Keyword" },
    ],
  },
  {
    channel: "discord",
    title: "Discord",
    items: [
      { label: "CS Career Hub", hint: "Server" },
      { label: "Tech Career Growth", hint: "Server" },
    ],
  },
  {
    channel: "slack",
    title: "Slack",
    items: [{ label: "Career Changers Collective", hint: "Community" }],
  },
  {
    channel: "producthunt",
    title: "Product Hunt",
    items: [
      { label: "Teal followers", hint: "Similar product audience" },
      { label: "Rezi followers", hint: "Similar product audience" },
    ],
  },
];

export const demoProspects: Pick<
  Prospect,
  | "id"
  | "name"
  | "company"
  | "position"
  | "email"
  | "source"
  | "status"
  | "tags"
>[] = [
  {
    id: "p1",
    name: "Maya Chen",
    company: "Freelance",
    position: "Career Coach",
    email: "maya@coachmaya.com",
    source: "LinkedIn",
    status: "replied",
    tags: ["coach", "warm"],
  },
  {
    id: "p2",
    name: "Daniel Osei",
    company: "Self",
    position: "New Grad — SWE",
    email: "daniel.osei@gmail.com",
    source: "Reddit r/cscareerquestions",
    status: "contacted",
    tags: ["new-grad"],
  },
  {
    id: "p3",
    name: "Priya Nair",
    company: "BrightPath Coaching",
    position: "Founder",
    email: "priya@brightpath.co",
    source: "LinkedIn",
    status: "meeting_scheduled",
    tags: ["coach", "hot"],
  },
  {
    id: "p4",
    name: "Tom Becker",
    company: "Self",
    position: "Career Changer",
    email: "tbecker@outlook.com",
    source: "Discord — CS Career Hub",
    status: "interested",
    tags: ["switcher"],
  },
  {
    id: "p5",
    name: "Aisha Rahman",
    company: "NextStep Recruiting",
    position: "Recruiter",
    email: "aisha@nextstep.io",
    source: "Twitter/X",
    status: "new",
    tags: ["recruiter"],
  },
  {
    id: "p6",
    name: "Liam Wright",
    company: "Self",
    position: "Bootcamp Grad",
    email: "liam.w@gmail.com",
    source: "Reddit r/resumes",
    status: "customer",
    tags: ["new-grad", "paid"],
  },
];

export const prospectStatusLabels: Record<ProspectStatus, string> = {
  new: "New",
  contacted: "Contacted",
  replied: "Replied",
  interested: "Interested",
  meeting_scheduled: "Meeting Scheduled",
  customer: "Customer",
  lost: "Lost",
};

export const demoCampaign: {
  type: Campaign["type"];
  typeLabel: string;
  messages: { kind: string; label: string; body: string }[];
} = {
  type: "cold_email",
  typeLabel: "Cold Email",
  messages: [
    {
      kind: "first",
      label: "First message",
      body: `Hi {{first_name}},\n\nI saw you help {{industry}} folks land roles — I built ResumeAI to turn a rough work history into an ATS-ready resume in minutes. Thought it might be useful for the people you work with at {{company_name}}.\n\nOpen to a quick look? Happy to set you up with free access.\n\n— The {{product_name}} team`,
    },
    {
      kind: "follow_up_1",
      label: "Follow-up #1 (Day 3)",
      body: `Hi {{first_name}}, just floating this back up. The free access offer for {{company_name}} still stands — want me to send a link?`,
    },
    {
      kind: "follow_up_2",
      label: "Follow-up #2 (Day 7)",
      body: `Hey {{first_name}} — last nudge from me. If resumes aren't a priority right now, no worries at all. If they are, ResumeAI takes ~5 minutes to try.`,
    },
    {
      kind: "follow_up_3",
      label: "Follow-up #3 (Day 14)",
      body: `Hi {{first_name}}, closing the loop. I'll leave you the link in case it's ever helpful: {{product_name}}. Wishing your candidates lots of callbacks!`,
    },
  ],
};

export const demoReferrals = {
  code: "ZVX-7F3A2C",
  totalReferrals: 4,
  activeReferrals: 2,
  rewardsEarned: 36,
  history: [
    { email: "jordan@example.com", status: "active", reward: "Free Month" },
    { email: "sam@example.com", status: "active", reward: "Free Month" },
    { email: "alex@example.com", status: "pending", reward: "—" },
    { email: "kim@example.com", status: "rewarded", reward: "$12 cash" },
  ],
};
