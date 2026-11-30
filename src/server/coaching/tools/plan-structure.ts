import "server-only";
import { z } from "zod";
import { addDays, mondayOf } from "@/features/plans/model/dates";
import type { PlanChangeset } from "@/features/plans/operations/apply";
import type { PlanState } from "@/features/plans/model/plan";
import { planStructure } from "@/features/plans/review/structure";
import { toolError } from "./errors";

export const claimedBackToBackInput = z
  .array(z.iso.date())
  .max(40)
  .optional()
  .describe(
    "First day (YYYY-MM-DD) of every back-to-back long-run pair the summary or rationale describes, or an empty list when they describe none. Stride checks it against the sessions and rejects the proposal when it differs.",
  );

export const structureSchema = z.strictObject({
  backToBackDays: z.array(
    z.strictObject({
      firstDay: z.iso.date(),
      secondDay: z.iso.date(),
      firstMinutes: z.int().nonnegative(),
      secondMinutes: z.int().nonnegative(),
    }),
  ),
  peakWeek: z
    .strictObject({ weekStart: z.iso.date(), minutes: z.int().nonnegative() })
    .optional(),
  longestRun: z
    .strictObject({ date: z.iso.date(), minutes: z.int().nonnegative() })
    .optional(),
});

export function changedRange(before: PlanState, changeset: PlanChangeset) {
  const dates = [
    ...before.sessions
      .filter((session) =>
        changeset.sessions.closed.includes(session.sessionKey),
      )
      .map((session) => session.scheduledOn),
    ...changeset.sessions.added.map((session) => session.scheduledOn),
  ].sort();
  return dates.length > 0
    ? {
        from: mondayOf(dates[0]),
        to: addDays(mondayOf(dates[dates.length - 1]), 6),
      }
    : null;
}

export function checkStructure(
  state: PlanState,
  range: { from: string; to: string },
  claimed: readonly string[] | undefined,
) {
  const structure = planStructure(state.sessions, range);
  const detected = structure.backToBackDays.map((pair) => pair.firstDay);
  if (
    claimed !== undefined &&
    [...new Set(claimed)].sort().join() !== detected.join()
  )
    throw toolError("validation_failed", {
      reason: "structure_mismatch",
      claimedBackToBackDays: [...new Set(claimed)].sort(),
      backToBackDays: structure.backToBackDays,
    });
  return {
    backToBackDays: structure.backToBackDays,
    ...(structure.peakWeek ? { peakWeek: structure.peakWeek } : {}),
    ...(structure.longestRun ? { longestRun: structure.longestRun } : {}),
  };
}
