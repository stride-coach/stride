import { addDays, mondayOf } from "../model/dates";
import type { PlanSession } from "../model/plan";

export const backToBackSecondMinimumMinutes = 90;

export type BackToBack = {
  firstDay: string;
  secondDay: string;
  firstMinutes: number;
  secondMinutes: number;
};

export type PlanStructure = {
  backToBackDays: BackToBack[];
  peakWeek: { weekStart: string; minutes: number } | null;
  longestRun: { date: string; minutes: number } | null;
};

const minutes = (session: PlanSession) =>
  Math.round(session.targets.durationSeconds / 60);

function isRun(session: PlanSession) {
  return (
    (session.sport === "run" || session.sport === "trail") &&
    session.kind !== "race"
  );
}

function isLongRun(session: PlanSession) {
  return isRun(session) && session.kind === "long";
}

function longest(sessions: PlanSession[]) {
  return sessions.reduce<PlanSession | null>(
    (best, session) =>
      best === null || minutes(session) > minutes(best) ? session : best,
    null,
  );
}

export function backToBackDays(sessions: readonly PlanSession[]): BackToBack[] {
  const longByDay = new Map<string, PlanSession[]>();
  for (const session of sessions.filter(isLongRun))
    longByDay.set(session.scheduledOn, [
      ...(longByDay.get(session.scheduledOn) ?? []),
      session,
    ]);
  return [...longByDay.keys()].sort().flatMap((day) => {
    const first = longest(longByDay.get(day) ?? []);
    const second = longest(longByDay.get(addDays(day, 1)) ?? []);
    if (!first || !second) return [];
    const secondMinutes = minutes(second);
    return secondMinutes >= backToBackSecondMinimumMinutes ||
      secondMinutes * 2 >= minutes(first)
      ? [
          {
            firstDay: day,
            secondDay: second.scheduledOn,
            firstMinutes: minutes(first),
            secondMinutes,
          },
        ]
      : [];
  });
}

export function planStructure(
  sessions: readonly PlanSession[],
  range: { from: string; to: string },
): PlanStructure {
  const inRange = sessions.filter(
    (session) =>
      session.scheduledOn >= range.from && session.scheduledOn <= range.to,
  );
  const runs = inRange.filter(isRun);
  const weekly = new Map<string, number>();
  for (const session of runs) {
    const weekStart = mondayOf(session.scheduledOn);
    weekly.set(weekStart, (weekly.get(weekStart) ?? 0) + minutes(session));
  }
  const peak = [...weekly.entries()].reduce<[string, number] | null>(
    (best, entry) => (best === null || entry[1] > best[1] ? entry : best),
    null,
  );
  const run = longest(runs);
  return {
    backToBackDays: backToBackDays(inRange),
    peakWeek: peak ? { weekStart: peak[0], minutes: peak[1] } : null,
    longestRun: run ? { date: run.scheduledOn, minutes: minutes(run) } : null,
  };
}
