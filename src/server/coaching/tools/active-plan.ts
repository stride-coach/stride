import "server-only";
import { z } from "zod";
import { localToday } from "@/features/plans/constraints";
import { addDays } from "@/features/plans/model/dates";
import { sessionSchema, weekSchema } from "@/features/plans/model/plan";
import type { OnboardingContext } from "@/server/onboarding/context";
import { readActivePlan } from "@/server/plans/stored";
import { defineTool } from "./define";
import { toolError } from "./errors";

export const maxRangeDays = 42;

export const dateRangeInput = z
  .strictObject({
    from: z.iso.date().describe("First date to read (YYYY-MM-DD)."),
    to: z.iso
      .date()
      .describe(
        `Last date to read (YYYY-MM-DD), at most ${maxRangeDays} days after from.`,
      ),
  })
  .refine(({ from, to }) => from <= to && addDays(from, maxRangeDays) >= to, {
    message: "range_too_large",
  });

export async function requireActivePlan(context: OnboardingContext) {
  const stored = await readActivePlan(context);
  if (!stored) throw toolError("no_active_plan");
  return stored;
}

export const planHeaderSchema = z.strictObject({
  title: z.string(),
  startsOn: z.iso.date(),
  endsOn: z.iso.date(),
  timeZone: z.string(),
  version: z.number().int().positive(),
});

const proposalOutcomes = [
  "applied",
  "stale",
  "invalid",
  "rejected",
  "reverted",
] as const;

const recentProposalSchema = z.strictObject({
  id: z.uuid(),
  title: z.string(),
  status: z.enum(proposalOutcomes),
  baseVersion: z.number().int().positive().nullable(),
  appliedVersion: z.number().int().positive().nullable(),
  decidedAt: z.string(),
});

const recentProposalLimit = 5;

async function readRecentProposals(context: OnboardingContext, planId: string) {
  const { data, error } = await context.client
    .from("plan_proposals")
    .select("id, title, status, base_version, applied_version, updated_at")
    .eq("user_id", context.userId)
    .eq("plan_id", planId)
    .in("status", [...proposalOutcomes])
    .order("updated_at", { ascending: false })
    .limit(recentProposalLimit);
  if (error) throw new Error("Unable to read the recent plan proposals");
  return z.array(recentProposalSchema).parse(
    (data ?? []).map((row) => ({
      id: row.id,
      title: row.title,
      status: row.status,
      baseVersion: row.base_version,
      appliedVersion: row.applied_version,
      decidedAt: row.updated_at,
    })),
  );
}

export const readActivePlanTool = defineTool({
  name: "read_active_plan",
  description:
    "Read the athlete's active training plan for a date range: weeks, planned sessions with their keys, dates, content and targets, the plan version, and the outcome of the latest decided proposals on this plan (applied: in the plan; stale or invalid: never applied, the plan does not contain them; rejected; reverted). Returns JSON. Session keys from this result are the only valid keys for proposal operations.",
  class: "read",
  dataClasses: ["plan"],
  input: dateRangeInput,
  output: z.strictObject({
    today: z.iso.date(),
    plan: planHeaderSchema,
    weeks: z.array(weekSchema),
    sessions: z.array(sessionSchema),
    recentProposals: z.array(recentProposalSchema),
  }),
  run: async (context, { from, to }) => {
    const stored = await requireActivePlan(context);
    const { plan, weeks, sessions } = stored.state;
    const recentProposals = await readRecentProposals(context, stored.planId);
    return {
      today: localToday(plan.timeZone),
      plan: {
        title: plan.title,
        startsOn: plan.startsOn,
        endsOn: plan.endsOn,
        timeZone: plan.timeZone,
        version: stored.activeVersion,
      },
      weeks: weeks.filter(
        (week) => week.weekStart <= to && addDays(week.weekStart, 6) >= from,
      ),
      sessions: sessions.filter(
        (session) => session.scheduledOn >= from && session.scheduledOn <= to,
      ),
      recentProposals,
    };
  },
});
