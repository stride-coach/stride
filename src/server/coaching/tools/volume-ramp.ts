import "server-only";
import { z } from "zod";
import { summarizeHistory } from "@/features/plans/history/summary";
import {
  addDays,
  daysBetween,
  isMonday,
  mondayOf,
} from "@/features/plans/model/dates";
import type { PlanState } from "@/features/plans/model/plan";
import { isRunning, isUltraTarget } from "@/features/plans/validation/input";
import { volumeRamp } from "@/features/plans/validation/ramp";
import { deloadWeekTypes } from "@/features/plans/validation/reference";
import { thresholds } from "@/features/plans/validation/thresholds";
import { loadPlanningInput } from "@/server/plans/draft";
import { requireActivePlan } from "./active-plan";
import { defineTool } from "./define";
import { toolError } from "./errors";

const maxRampWeeks = 40;

const rampInput = z
  .strictObject({
    from: z.iso
      .date()
      .describe(
        "Monday of the plan week the ramp starts from (YYYY-MM-DD), usually the last build week that stays as it is.",
      ),
    to: z.iso
      .date()
      .describe("Monday of the requested peak week (YYYY-MM-DD)."),
    peakMinutes: z
      .int()
      .positive()
      .max(3_000)
      .optional()
      .describe("Requested weekly running time at the peak, in minutes."),
    peakKm: z
      .number()
      .positive()
      .max(400)
      .optional()
      .describe(
        "Requested weekly distance at the peak, in km, converted to time with the athlete's held pace.",
      ),
  })
  .refine(
    ({ from, to, peakMinutes, peakKm }) =>
      isMonday(from) &&
      isMonday(to) &&
      from < to &&
      daysBetween(from, to) <= 7 * maxRampWeeks &&
      (peakMinutes === undefined) !== (peakKm === undefined),
    { message: "invalid_ramp" },
  );

const percent = (ratio: number) => Math.round(ratio * 1_000) / 10;
const minutes = (seconds: number) => Math.round(seconds / 60);

function plannedSeconds(state: PlanState, weekStart: string) {
  const running = state.sessions.filter(
    (session) =>
      session.scheduledOn >= weekStart &&
      session.scheduledOn < addDays(weekStart, 7) &&
      isRunning(session) &&
      session.kind !== "race",
  );
  if (running.length > 0)
    return running.reduce(
      (total, session) => total + session.targets.durationSeconds,
      0,
    );
  return (
    state.weeks.find((week) => week.weekStart === weekStart)?.targets
      .durationSeconds ?? null
  );
}

export const computeVolumeRampTool = defineTool({
  name: "compute_volume_ramp",
  description:
    "Compute the weekly volume ramp the active plan needs to reach a requested peak: from the planned running time of the `from` week to the requested peak in the `to` week, keeping the plan's recovery weeks in between. Returns the number of build weeks, the recovery weeks, the even increase needed per build week, the largest increase Stride's validator would measure against its 4-week reference (rule P1) and the week it falls on, the validator's limits in percent, whether the ramp stays within them, and the week-by-week minutes. Returns JSON. Quote these numbers when you cap or refuse a requested volume.",
  class: "compute",
  dataClasses: ["plan", "training"],
  input: rampInput,
  output: z.strictObject({
    fromWeek: z.iso.date(),
    peakWeek: z.iso.date(),
    startMinutes: z.int().nonnegative(),
    peakMinutes: z.int().positive(),
    peakFromKm: z
      .strictObject({ km: z.number(), paceSecondsPerKm: z.int() })
      .optional(),
    buildWeeks: z.int().nonnegative(),
    recoveryWeeks: z.array(z.iso.date()),
    weeklyIncreasePct: z.number(),
    largestIncreasePct: z.number(),
    largestIncreaseWeek: z.iso.date(),
    weeklyIncreaseLimitPct: z.number(),
    strongIncreaseLimitPct: z.number(),
    withinLimit: z.boolean(),
    weeks: z.array(
      z.strictObject({
        weekStart: z.iso.date(),
        minutes: z.int().nonnegative(),
        recovery: z.boolean(),
      }),
    ),
  }),
  run: async (context, { from, to, peakMinutes, peakKm }) => {
    const [stored, { today, input: planning }] = await Promise.all([
      requireActivePlan(context),
      loadPlanningInput(context),
    ]);
    const { state } = stored;
    const startSeconds = plannedSeconds(state, from);
    if (!startSeconds) throw toolError("not_found", { week: from });
    const history = summarizeHistory(planning.activities, today);
    const pace = history.heldPaceSecondsPerKm;
    if (peakKm !== undefined && !pace)
      throw toolError("invalid_input", { reason: "no_held_pace" });
    const peakSeconds =
      peakMinutes !== undefined ? peakMinutes * 60 : peakKm! * pace!;
    const weekTypes = new Map(
      state.weeks.map((week) => [week.weekStart, week.weekType]),
    );
    const currentWeek = mondayOf(today);
    const previous = Array.from(
      { length: thresholds.weeklyReferenceWeeks },
      (_, index) =>
        addDays(from, -7 * (thresholds.weeklyReferenceWeeks - index)),
    ).flatMap((weekStart) => {
      const seconds =
        weekStart >= currentWeek
          ? plannedSeconds(state, weekStart)
          : (history.weeks.find((week) => week.weekStart === weekStart)
              ?.durationSeconds ?? null);
      return seconds === null
        ? []
        : [{ weekStart, seconds, weekType: weekTypes.get(weekStart) }];
    });
    const path = [];
    for (
      let weekStart = addDays(from, 7);
      weekStart <= to;
      weekStart = addDays(weekStart, 7)
    ) {
      const recovery = deloadWeekTypes.has(weekTypes.get(weekStart) ?? "");
      path.push({
        weekStart,
        recovery,
        plannedSeconds: recovery ? plannedSeconds(state, weekStart) : null,
      });
    }
    const primary = planning.races.find(
      (race) => race.id === state.plan.primaryRaceId,
    );
    const ramp = volumeRamp({
      start: { weekStart: from, seconds: startSeconds },
      peak: { weekStart: to, seconds: peakSeconds },
      path,
      previous,
      ultra: isUltraTarget(
        primary?.distanceKm,
        planning.health?.conditions ?? [],
      ),
      provenWeeklySeconds: history.provenDurationSeconds,
    });
    return {
      fromWeek: from,
      peakWeek: to,
      startMinutes: minutes(startSeconds),
      peakMinutes: minutes(peakSeconds),
      ...(peakKm !== undefined && pace
        ? { peakFromKm: { km: peakKm, paceSecondsPerKm: Math.round(pace) } }
        : {}),
      buildWeeks: ramp.buildWeeks,
      recoveryWeeks: ramp.recoveryWeeks,
      weeklyIncreasePct: percent(ramp.weeklyIncrease),
      largestIncreasePct: percent(ramp.largestIncrease.increase),
      largestIncreaseWeek: ramp.largestIncrease.weekStart,
      weeklyIncreaseLimitPct: percent(ramp.weeklyIncreaseLimit),
      strongIncreaseLimitPct: percent(ramp.strongIncreaseLimit),
      withinLimit: ramp.withinLimit,
      weeks: ramp.weeks.map((week) => ({
        weekStart: week.weekStart,
        minutes: minutes(week.seconds),
        recovery: week.recovery,
      })),
    };
  },
});
