# LaunchLift — First Customer OS · MVP Product Specification v1

> Extracted from `First Customer OS MVP Product Specification v1.docx` (source of truth).

## Vision

Help founders, indie hackers, SaaS creators, agencies, consultants, and startup teams get
their **first paying customer** after launching their product.

## Core promise

> **"From Launch Day to First Paying Customer."**

We do **not** sell marketing tools. We help founders **discover, contact, and convert** their
first customers.

## Target customers

**Primary users:** SaaS founders, AI startup founders, indie hackers, agency owners,
freelancers, consultants, solopreneurs.

**Common problem:** product is built, website is live — but no customers, no leads, no sales
process.

## MVP goals

Help users: define their ideal customer · discover where customers exist · create outreach
campaigns · manage prospects · track conversations · get first paying customers.

## Dashboard structure

### Dashboard Overview
Quick overview of progress.
- **Metrics:** Total Prospects, Outreach Sent, Replies Received, Meetings Booked, Paying
  Customers, Conversion Rate.
- **Widgets:** Recent Activities, New Replies, Tasks To Complete, Referral Statistics.

### Product Profile
Collect information about the user's product.
- **Fields:** Product Name, Website URL, Product Description, Industry, Pricing Model, Monthly
  Price, Target Market, Competitors, Launch Date.
- **Output:** Product Summary, Customer Acquisition Plan.

### ICP Builder
Create Ideal Customer Profiles.
- **Input:** Product Information.
- **Output:** Customer Persona, Industry, Job Titles, Company Sizes, Geographic Markets, Pain
  Points, Desired Outcomes.

### Customer Discovery
Show where customers can be found.
- **Outputs:** LinkedIn (job titles, search keywords), Reddit (communities), Twitter/X
  (keywords), Facebook (groups), Discord (servers), Slack (communities), Product Hunt (similar
  product audiences).

### Outreach Generator
Generate outreach campaigns.
- **Campaign types:** Cold Email, LinkedIn Message, Twitter DM, Reddit Message, Community
  Introduction Post.
- **Generated assets:** First Message, Follow-Up #1, #2, #3.
- **Personalization variables:** First Name, Company Name, Product Name, Industry.

### Lead Management
Store and manage prospects.
- **Fields:** Name, Company, Position, Email, LinkedIn URL, Source, Status, Notes.
- **Status options:** New, Contacted, Replied, Interested, Meeting Scheduled, Customer, Lost.
- **Features:** Search, Filters, Notes, Tags.

### CRM Pipeline
Track progress with a drag-and-drop interface.
- **Pipeline columns:** New Lead, Contacted, Responded, Qualified, Meeting, Proposal,
  Customer, Lost.

### Referrals
Acquire new founders.
- **Rewards:** Free Month, Credits, Cash Commission.
- **Metrics:** Referral Link, Total Referrals, Active Referrals, Rewards Earned.

## AI features (Phase 1)

AI ICP Generator · AI Outreach Generator · AI Community Discovery · AI Follow-Up Generator.
No advanced automation required.

## Manual service layer

Founder pays a subscription; an internal team manually performs: ICP review, outreach review,
lead research, community recommendations, messaging optimization, weekly growth suggestions.
This creates real value before full automation.

## Internal admin dashboard

Manage clients manually. **Pages:** Clients, Leads, Tasks, Referrals, Growth Reports.
**Client profile includes:** Product Information, Outreach Status, Assigned Tasks, Progress
Notes.

## Weekly workflow

- **Day 1:** Founder signs up.
- **Day 2:** ICP generated.
- **Day 3:** Lead sources identified.
- **Day 4:** Outreach campaign generated.
- **Day 5:** First outreach launched.
- **Week 2+:** Replies tracked, meetings booked, customers acquired.

## Database entities

Users · Products · ICPs · LeadSources · Prospects · Campaigns · Messages · PipelineStages ·
Tasks · Referrals · ActivityLogs.

## Recommended tech stack

Frontend: Next.js, TailwindCSS, Shadcn UI · Backend: Supabase · Database: PostgreSQL · Auth:
Supabase Auth · AI: OpenAI API · Emails: Resend · Payments: Stripe · Hosting: Vercel.

## Version 1 launch goal

**Do NOT build:** SEO Automation, Blog Automation, Ads Automation, Voice Agents, Social
Scheduling, Advanced Analytics.

**Build only:** Product Profile, ICP Builder, Customer Discovery, Outreach Generator, Lead
Management, CRM Pipeline, Referral System, Admin Dashboard.

**Success metric:** help users get their first customer within **30–60 days** after product
launch.
