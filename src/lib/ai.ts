import "server-only";

import OpenAI from "openai";

import type {
  ClientIntake,
  PlanStep,
  AgentMessage,
} from "@/lib/supabase/types";

export type DraftedStep = { title: string; description: string };

/** True when an OpenAI key is configured (the agent features need it). */
export function aiEnabled(): boolean {
  return Boolean(process.env.OPENAI_API_KEY);
}

const AGENT_MODEL = "gpt-4o-mini";

function client(): OpenAI {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

/** A compact brief about the client the agent is working for. */
function clientBrief(intake: ClientIntake): string {
  return [
    `Client product: ${intake.product_name}`,
    intake.website ? `Website: ${intake.website}` : "",
    intake.description ? `Description: ${intake.description}` : "",
    intake.goals ? `Goals: ${intake.goals}` : "",
    intake.budget ? `Budget: ${intake.budget}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

const AGENT_SYSTEM =
  "You are LaunchLift's senior growth strategist, embedded with the delivery team. " +
  "You help the team land this specific client's FIRST paying customer. Be concrete, " +
  "practical, and professional — give real ICPs, real channels, and ready-to-send outreach " +
  "copy, not generic advice. Keep answers tight and immediately usable.";

/**
 * Free-form chat with the agent, scoped to one client request.
 * `history` is prior turns (oldest first). Returns the assistant's reply, or a
 * friendly fallback if the AI isn't configured / errors.
 */
export async function agentChat(
  intake: ClientIntake,
  history: Pick<AgentMessage, "role" | "content">[],
  userMessage: string
): Promise<string> {
  if (!aiEnabled())
    return "AI is not configured yet — add OPENAI_API_KEY to enable the assistant.";
  try {
    const completion = await client().chat.completions.create({
      model: AGENT_MODEL,
      messages: [
        { role: "system", content: `${AGENT_SYSTEM}\n\n${clientBrief(intake)}` },
        ...history.map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: userMessage },
      ],
    });
    return (
      completion.choices[0]?.message?.content?.trim() ||
      "I couldn't generate a response — try again."
    );
  } catch (e) {
    console.error("agentChat failed:", e);
    return "The assistant hit an error. Please try again.";
  }
}

/**
 * Draft the actual deliverable for one plan step (the ICP, the outreach copy,
 * the lead-source list, …). Returns ready-to-use text the team can refine.
 */
export async function draftStepWork(
  intake: ClientIntake,
  step: Pick<PlanStep, "title" | "description">
): Promise<string> {
  if (!aiEnabled())
    return "AI is not configured yet — add OPENAI_API_KEY to enable drafting.";
  try {
    const completion = await client().chat.completions.create({
      model: AGENT_MODEL,
      messages: [
        { role: "system", content: `${AGENT_SYSTEM}\n\n${clientBrief(intake)}` },
        {
          role: "user",
          content:
            `Produce the deliverable for this step of the plan:\n` +
            `Step: ${step.title}\n` +
            (step.description ? `Detail: ${step.description}\n` : "") +
            `\nWrite the finished work product (e.g. the ICP, the channel list, or the ` +
            `outreach messages) so the team can use it directly. Use clear headings and bullets.`,
        },
      ],
    });
    return (
      completion.choices[0]?.message?.content?.trim() ||
      "Couldn't draft this step — try again."
    );
  } catch (e) {
    console.error("draftStepWork failed:", e);
    return "Drafting hit an error. Please try again.";
  }
}

/**
 * Recommend the single next action for the team, given current step progress.
 */
export async function suggestNextAction(
  intake: ClientIntake,
  steps: Pick<PlanStep, "title" | "status">[]
): Promise<string> {
  if (!aiEnabled())
    return "AI is not configured yet — add OPENAI_API_KEY to enable recommendations.";
  try {
    const progress = steps
      .map((s) => `- [${s.status}] ${s.title}`)
      .join("\n");
    const completion = await client().chat.completions.create({
      model: AGENT_MODEL,
      messages: [
        { role: "system", content: `${AGENT_SYSTEM}\n\n${clientBrief(intake)}` },
        {
          role: "user",
          content:
            `Here is the current plan progress:\n${progress}\n\n` +
            `In 3–5 sentences, tell the team the single most important next action ` +
            `to move this client toward their first paying customer, and why.`,
        },
      ],
    });
    return (
      completion.choices[0]?.message?.content?.trim() ||
      "Couldn't generate a recommendation — try again."
    );
  } catch (e) {
    console.error("suggestNextAction failed:", e);
    return "Recommendation hit an error. Please try again.";
  }
}

/**
 * The team's proven playbook — used verbatim when OpenAI is unavailable or
 * errors, so an intake submission never fails on the AI step.
 */
const TEMPLATE_PLAYBOOK: DraftedStep[] = [
  {
    title: "Kickoff & positioning",
    description:
      "Review the product, sharpen the one-line positioning, and confirm goals and constraints with the client.",
  },
  {
    title: "Define the ICP",
    description:
      "Build the Ideal Customer Profile — personas, job titles, company sizes, pain points, and desired outcomes.",
  },
  {
    title: "Identify lead sources",
    description:
      "Find the exact communities, keywords, and audiences (LinkedIn, Reddit, Discord, Slack, Product Hunt) where the ICP gathers.",
  },
  {
    title: "Build outreach assets",
    description:
      "Write the first message plus three follow-ups, tailored to the top channels.",
  },
  {
    title: "Launch first campaign",
    description:
      "Send the first batch of outreach and start tracking opens, replies, and interest.",
  },
  {
    title: "Handle replies & book meetings",
    description:
      "Respond to interested prospects, qualify them, and book intro calls.",
  },
  {
    title: "Weekly review & optimize",
    description:
      "Review what's working, refine messaging and targeting, and report progress toward customer #1.",
  },
];

/**
 * Draft an ordered step-by-step acquisition plan for a client's intake.
 * Uses OpenAI when configured; otherwise (or on any error) returns the
 * template playbook. Never throws — the caller relies on always getting steps.
 */
export async function draftPlanSteps(
  intake: Pick<
    ClientIntake,
    "product_name" | "website" | "description" | "goals" | "budget"
  >
): Promise<DraftedStep[]> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return TEMPLATE_PLAYBOOK;

  try {
    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are LaunchLift's growth strategist. Given a client's product, produce an ordered, concrete plan to land their first paying customer in 30–60 days. " +
            'Respond ONLY with JSON of the form {"steps":[{"title":string,"description":string}]} — 6 to 8 steps, each title under 8 words, each description 1–2 sentences and actionable.',
        },
        {
          role: "user",
          content: [
            `Product: ${intake.product_name}`,
            intake.website ? `Website: ${intake.website}` : "",
            intake.description ? `Description: ${intake.description}` : "",
            intake.goals ? `Goals: ${intake.goals}` : "",
            intake.budget ? `Budget: ${intake.budget}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) return TEMPLATE_PLAYBOOK;

    const parsed = JSON.parse(raw) as { steps?: unknown };
    const steps = Array.isArray(parsed.steps) ? parsed.steps : [];

    const clean: DraftedStep[] = steps
      .map((s) => {
        const step = s as Record<string, unknown>;
        return {
          title: String(step.title ?? "").trim(),
          description: String(step.description ?? "").trim(),
        };
      })
      .filter((s) => s.title.length > 0);

    return clean.length > 0 ? clean : TEMPLATE_PLAYBOOK;
  } catch (e) {
    console.error("draftPlanSteps failed, using template playbook:", e);
    return TEMPLATE_PLAYBOOK;
  }
}
