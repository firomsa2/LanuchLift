/**
 * Database row shapes mirroring `supabase/migrations`.
 *
 * Hand-written for now. Once your Supabase project is linked you can replace
 * this with generated types:
 *   supabase gen types typescript --linked > src/lib/supabase/types.ts
 */

export type AppPlan = "free" | "starter" | "pro";
export type AppRole = "founder" | "admin";
export type PricingModel = "free" | "one_time" | "subscription" | "usage_based";
export type DiscoveryChannel =
  | "linkedin"
  | "reddit"
  | "twitter"
  | "facebook"
  | "discord"
  | "slack"
  | "producthunt";
export type ProspectStatus =
  | "new"
  | "contacted"
  | "replied"
  | "interested"
  | "meeting_scheduled"
  | "customer"
  | "lost";
export type CampaignType =
  | "cold_email"
  | "linkedin_message"
  | "twitter_dm"
  | "reddit_message"
  | "community_intro";
export type MessageKind = "first" | "follow_up_1" | "follow_up_2" | "follow_up_3";
export type TaskStatus = "todo" | "in_progress" | "done";
export type ReferralReward = "free_month" | "credits" | "cash_commission";
export type ReferralStatus = "pending" | "active" | "rewarded" | "expired";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  plan: AppPlan;
  role: AppRole;
  referral_code: string | null;
  referred_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  user_id: string;
  name: string;
  website_url: string | null;
  description: string | null;
  industry: string | null;
  pricing_model: PricingModel | null;
  monthly_price: number | null;
  target_market: string | null;
  competitors: string[] | null;
  launch_date: string | null;
  summary: string | null;
  acquisition_plan: string | null;
  created_at: string;
  updated_at: string;
}

export interface Icp {
  id: string;
  user_id: string;
  product_id: string | null;
  persona: string | null;
  industry: string | null;
  job_titles: string[] | null;
  company_sizes: string[] | null;
  geographies: string[] | null;
  pain_points: string[] | null;
  desired_outcomes: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface LeadSource {
  id: string;
  user_id: string;
  icp_id: string | null;
  channel: DiscoveryChannel;
  label: string;
  url: string | null;
  keywords: string[] | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Prospect {
  id: string;
  user_id: string;
  name: string;
  company: string | null;
  position: string | null;
  email: string | null;
  linkedin_url: string | null;
  source: string | null;
  status: ProspectStatus;
  notes: string | null;
  tags: string[] | null;
  pipeline_stage_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Campaign {
  id: string;
  user_id: string;
  product_id: string | null;
  name: string;
  type: CampaignType;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  user_id: string;
  campaign_id: string;
  kind: MessageKind;
  body: string;
  created_at: string;
  updated_at: string;
}

export interface PipelineStage {
  id: string;
  user_id: string;
  name: string;
  position: number;
  created_at: string;
}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Referral {
  id: string;
  referrer_id: string;
  referee_id: string | null;
  referee_email: string | null;
  status: ReferralStatus;
  reward_type: ReferralReward | null;
  reward_amount: number | null;
  created_at: string;
  updated_at: string;
}

export interface ActivityLog {
  id: string;
  user_id: string;
  type: string;
  payload: Record<string, unknown>;
  occurred_at: string;
}
