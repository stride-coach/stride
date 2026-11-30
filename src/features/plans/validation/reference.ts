import { addDays } from "../model/dates";
import { thresholds } from "./thresholds";

export const deloadWeekTypes: ReadonlySet<string> = new Set([
  "recovery",
  "taper",
  "race",
  "post_race",
]);

export type HeldDip = "race" | "taper" | "recovery";

type WeekTypeOf = (weekStart: string) => string | undefined;

export function weeklyReference({
  previous,
  ultra,
  floor,
  weekTypeOf,
}: {
  previous: { weekStart: string; value: number }[];
  ultra: boolean;
  floor: number;
  weekTypeOf: WeekTypeOf;
}) {
  const mean =
    previous.reduce((total, week) => total + week.value, 0) / previous.length;
  const lastFull = ultra
    ? previous.find(
        (week) => !deloadWeekTypes.has(weekTypeOf(week.weekStart) ?? ""),
      )?.value
    : undefined;
  return Math.max(mean, floor, lastFull ?? 0);
}

export function provenReferenceFloor(
  provenWeeklySeconds: number,
  ultra: boolean,
) {
  return ultra ? provenWeeklySeconds * thresholds.ultraProvenReferenceShare : 0;
}

export function referenceWeeklySeconds({
  weeks,
  provenWeeklySeconds,
  ultra,
  weekTypeOf,
}: {
  weeks: { weekStart: string; durationSeconds: number }[];
  provenWeeklySeconds: number;
  ultra: boolean;
  weekTypeOf: WeekTypeOf;
}) {
  const previous = weeks
    .slice(-thresholds.weeklyReferenceWeeks)
    .reverse()
    .map((week) => ({
      weekStart: week.weekStart,
      value: week.durationSeconds,
    }));
  if (previous.length === 0) return 0;
  return weeklyReference({
    previous,
    ultra,
    floor: provenReferenceFloor(provenWeeklySeconds, ultra),
    weekTypeOf,
  });
}

const dipOfWeekType: Record<string, HeldDip> = {
  taper: "taper",
  race: "race",
  recovery: "recovery",
  post_race: "recovery",
};

const dipOrder: HeldDip[] = ["taper", "race", "recovery"];

export function heldWindowDip({
  weekStarts,
  weekTypeOf,
  raceDates,
}: {
  weekStarts: string[];
  weekTypeOf: WeekTypeOf;
  raceDates: string[];
}): HeldDip[] {
  const dips = new Set<HeldDip>();
  for (const weekStart of weekStarts) {
    const dip = dipOfWeekType[weekTypeOf(weekStart) ?? ""];
    if (dip) dips.add(dip);
    if (
      raceDates.some(
        (date) => date >= weekStart && date < addDays(weekStart, 7),
      )
    )
      dips.add("race");
  }
  return dipOrder.filter((dip) => dips.has(dip));
}
