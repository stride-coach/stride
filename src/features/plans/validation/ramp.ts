import { provenReferenceFloor, weeklyReference } from "./reference";
import { thresholds } from "./thresholds";

export const defaultRecoveryShare = 0.75;

export type RampPathWeek = {
  weekStart: string;
  recovery: boolean;
  plannedSeconds: number | null;
};

export type RampPreviousWeek = {
  weekStart: string;
  seconds: number;
  weekType: string | undefined;
};

export type VolumeRamp = {
  buildWeeks: number;
  recoveryWeeks: string[];
  weeklyIncrease: number;
  weeklyIncreaseLimit: number;
  strongIncreaseLimit: number;
  largestIncrease: { weekStart: string; increase: number };
  withinLimit: boolean;
  weeks: { weekStart: string; recovery: boolean; seconds: number }[];
};

export function volumeRamp({
  start,
  peak,
  path,
  previous,
  ultra,
  provenWeeklySeconds,
}: {
  start: { weekStart: string; seconds: number };
  peak: { weekStart: string; seconds: number };
  path: RampPathWeek[];
  previous: RampPreviousWeek[];
  ultra: boolean;
  provenWeeklySeconds: number;
}): VolumeRamp {
  const weeksToPeak = path.filter((week) => week.weekStart <= peak.weekStart);
  const isRecovery = (week: RampPathWeek) =>
    week.recovery && week.weekStart !== peak.weekStart;
  const buildWeeks = weeksToPeak.filter((week) => !isRecovery(week)).length;
  const ratio =
    buildWeeks > 0 && start.seconds > 0
      ? (peak.seconds / start.seconds) ** (1 / buildWeeks)
      : 1;
  let build = start.seconds;
  const weeks = weeksToPeak.map((week) => {
    if (isRecovery(week))
      return {
        weekStart: week.weekStart,
        recovery: true,
        seconds: Math.round(
          week.plannedSeconds ?? build * defaultRecoveryShare,
        ),
      };
    build *= ratio;
    return {
      weekStart: week.weekStart,
      recovery: false,
      seconds: Math.round(build),
    };
  });
  const timeline = [
    ...previous,
    { weekStart: start.weekStart, seconds: start.seconds, weekType: undefined },
    ...weeks.map((week) => ({
      weekStart: week.weekStart,
      seconds: week.seconds,
      weekType: week.recovery ? "recovery" : "build",
    })),
  ];
  const types = new Map(
    timeline.map((week) => [week.weekStart, week.weekType]),
  );
  const floor = provenReferenceFloor(provenWeeklySeconds, ultra);
  let largestIncrease = { weekStart: peak.weekStart, increase: 0 };
  timeline.forEach((week, index) => {
    if (index <= previous.length || week.weekType !== "build") return;
    const before = timeline
      .slice(Math.max(0, index - thresholds.weeklyReferenceWeeks), index)
      .reverse()
      .map((item) => ({ weekStart: item.weekStart, value: item.seconds }));
    const reference = weeklyReference({
      previous: before,
      ultra,
      floor,
      weekTypeOf: (weekStart) => types.get(weekStart),
    });
    if (reference <= 0) return;
    const increase = week.seconds / reference - 1;
    if (increase > largestIncrease.increase)
      largestIncrease = { weekStart: week.weekStart, increase };
  });
  const weeklyIncreaseLimit = thresholds.weeklyIncreaseRatio - 1;
  return {
    buildWeeks,
    recoveryWeeks: weeks
      .filter((week) => week.recovery)
      .map((week) => week.weekStart),
    weeklyIncrease: ratio - 1,
    weeklyIncreaseLimit,
    strongIncreaseLimit: thresholds.weeklyStrongIncreaseRatio - 1,
    largestIncrease,
    withinLimit: largestIncrease.increase <= weeklyIncreaseLimit,
    weeks,
  };
}
