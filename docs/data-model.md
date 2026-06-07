# Data Model (planned)

Entities from the product spec, intended for **Supabase / PostgreSQL**. Not yet implemented —
this is the target schema to build against. Every table should carry `id` (uuid),
`created_at`, `updated_at`, and (where user-scoped) `user_id` with row-level security.

| Entity          | Purpose                                              | Key fields |
| --------------- | --------------------------------------------------- | ---------- |
| **Users**       | Authenticated founders (Supabase Auth)              | email, name, plan, role |
| **Products**    | The user's product profile                          | name, website_url, description, industry, pricing_model, monthly_price, target_market, competitors, launch_date |
| **ICPs**        | Ideal Customer Profiles generated per product       | persona, industry, job_titles[], company_sizes[], geos[], pain_points[], desired_outcomes[] |
| **LeadSources** | Where customers gather (discovery output)           | channel (linkedin/reddit/twitter/facebook/discord/slack/producthunt), label, keywords[] |
| **Prospects**   | Individual leads                                     | name, company, position, email, linkedin_url, source, status, notes, tags[] |
| **Campaigns**   | Outreach campaigns                                  | type (cold_email/linkedin/twitter_dm/reddit/community), name, status |
| **Messages**    | Generated messages within a campaign                | campaign_id, kind (first/follow_up_1/2/3), body, variables |
| **PipelineStages** | CRM columns                                       | name (New Lead → Customer/Lost), order |
| **Tasks**       | To-dos (founder + internal team)                    | title, status, assignee, due_date, client_id |
| **Referrals**   | Referral tracking                                   | referrer_id, referee_id, status, reward_type, reward_amount |
| **ActivityLogs**| Activity feed                                       | user_id, type, payload, occurred_at |

## Status enums

- **Prospect status:** New · Contacted · Replied · Interested · Meeting Scheduled · Customer · Lost
- **Pipeline stages:** New Lead · Contacted · Responded · Qualified · Meeting · Proposal · Customer · Lost
- **Campaign types:** Cold Email · LinkedIn Message · Twitter DM · Reddit Message · Community Intro Post
- **Referral rewards:** Free Month · Credits · Cash Commission

## Relationships (high level)

```
User 1─* Product 1─* ICP
Product 1─* LeadSource
User 1─* Prospect *─1 PipelineStage
User 1─* Campaign 1─* Message
Prospect *─* Campaign        (who received which outreach)
User 1─* Task
User 1─* Referral
User 1─* ActivityLog
```
