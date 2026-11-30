import { isRunning } from "@/features/progress/history";
import type { PlanSession } from "../model/plan";
import { flatten, stepSeconds } from "../model/structure";

export const matchingAlgorithmVersion = "match-v3";

export const matchConfidence = {
  sameDay: 0.9,
} as const;

export const completedDurationRatio = 0.8;

export type SportFamily = "run" | "strength" | "cross";
export type AutoMatchStatus = "completed" | "partial";

export type MatchActivity = {
  id: string;
  type: string;
  startedAt: string;
  durationSeconds: number | null;
  distanceMeters: number | null;
  averageHeartRate: number | null;
};

export type MatchOverride = { sessionKey: string; activityId: string | null };

export type MatchCompliance = {
  duration: number | null;
  distance: number | null;
  intensity: number | null;
};

export type AutoMatch = {
  sessionKey: string;
  activityId: string;
  status: AutoMatchStatus;
  confidence: number;
  compliance: MatchCompliance;
};

export type MatchResult = {
  algorithmVersion: string;
  matches: AutoMatch[];
};

const strengthTypes = new Set(["strength_training", "yoga", "pilates"]);

export function activityFamily(type: string): SportFamily {
  if (isRunning(type)) return "run";
  if (strengthTypes.has(type)) return "strength";
  return "cross";
}

export function sessionFamily(session: PlanSession): SportFamily | null {
  if (session.sport === "rest" || session.kind === "rest") return null;
  if (session.sport === "run" || session.sport === "trail") return "run";
  return session.sport;
}

function day(activity: MatchActivity) {
  return activity.startedAt.slice(0, 10);
}

function ratio(actual: number | null, planned: number | null) {
  if (actual === null || planned === null || planned <= 0) return null;
  return Math.round((actual / planned) * 100) / 100;
}

function sum(values: (number | null)[]) {
  const present = values.filter((value): value is number => value !== null);
  return present.length === values.length && present.length > 0
    ? present.reduce((total, value) => total + value, 0)
    : null;
}

function weightedTarget(
  session: PlanSession,
  kind: "heart_rate_range" | "pace_range",
) {
  let seconds = 0;
  let weighted = 0;
  for (const step of flatten(session.structure)) {
    const duration = stepSeconds(step);
    if (duration === null || step.target.kind !== kind) continue;
    const mid =
      step.target.kind === "heart_rate_range"
        ? (step.target.minBpm + step.target.maxBpm) / 2
        : step.target.kind === "pace_range"
          ? (step.target.fastSecondsPerKm + step.target.slowSecondsPerKm) / 2
          : 0;
    seconds += duration;
    weighted += duration * mid;
  }
  return seconds > 0 ? weighted / seconds : null;
}

function averageHeartRate(activities: MatchActivity[]) {
  let seconds = 0;
  let weighted = 0;
  for (const activity of activities) {
    if (!activity.durationSeconds || !activity.averageHeartRate) continue;
    seconds += activity.durationSeconds;
    weighted += activity.durationSeconds * activity.averageHeartRate;
  }
  return seconds > 0 ? weighted / seconds : null;
}

function intensityRatio(
  session: PlanSession,
  activities: MatchActivity[],
  duration: number | null,
  distance: number | null,
) {
  const plannedHeartRate = weightedTarget(session, "heart_rate_range");
  const actualHeartRate = averageHeartRate(activities);
  if (plannedHeartRate !== null && actualHeartRate !== null)
    return ratio(actualHeartRate, plannedHeartRate);
  if (session.sport !== "run" || !duration || !distance) return null;
  const plannedPace = weightedTarget(session, "pace_range");
  return plannedPace === null
    ? null
    : ratio(duration / (distance / 1000), plannedPace);
}

function toMatches(
  session: PlanSession,
  activities: MatchActivity[],
): AutoMatch[] {
  const duration = sum(activities.map((item) => item.durationSeconds));
  const distance = sum(activities.map((item) => item.distanceMeters));
  const compliance: MatchCompliance = {
    duration: ratio(duration, session.targets.durationSeconds),
    distance: ratio(distance, session.targets.distanceMeters),
    intensity: intensityRatio(session, activities, duration, distance),
  };
  const status: AutoMatchStatus =
    compliance.duration !== null && compliance.duration < completedDurationRatio
      ? "partial"
      : "completed";
  return activities.map((activity) => ({
    sessionKey: session.sessionKey,
    activityId: activity.id,
    status,
    confidence: matchConfidence.sameDay,
    compliance: { ...compliance },
  }));
}

function byStart(first: MatchActivity, second: MatchActivity) {
  return (
    first.startedAt.localeCompare(second.startedAt) ||
    first.id.localeCompare(second.id)
  );
}

function bySchedule(first: PlanSession, second: PlanSession) {
  return (
    first.scheduledOn.localeCompare(second.scheduledOn) ||
    first.sessionKey.localeCompare(second.sessionKey)
  );
}

export function matchSessions({
  sessions,
  activities,
  overrides,
  today,
}: {
  sessions: PlanSession[];
  activities: MatchActivity[];
  overrides: MatchOverride[];
  today: string;
}): MatchResult {
  const coveredSessions = new Set(overrides.map((item) => item.sessionKey));
  const coveredActivities = new Set(
    overrides.flatMap((item) => (item.activityId ? [item.activityId] : [])),
  );
  const open = sessions
    .filter(
      (session) =>
        sessionFamily(session) !== null &&
        session.scheduledOn <= today &&
        !coveredSessions.has(session.sessionKey),
    )
    .sort(bySchedule);
  const free = activities
    .filter(
      (activity) =>
        !coveredActivities.has(activity.id) && day(activity) <= today,
    )
    .sort(byStart);
  const matches: AutoMatch[] = [];
  const assign = (session: PlanSession, picked: MatchActivity[]) => {
    if (picked.length > 0) matches.push(...toMatches(session, picked));
  };

  const days = [...new Set(open.map((session) => session.scheduledOn))];
  for (const date of days) {
    for (const family of ["run", "strength", "cross"] as const) {
      const planned = open.filter(
        (session) =>
          session.scheduledOn === date && sessionFamily(session) === family,
      );
      const done = free.filter(
        (activity) =>
          day(activity) === date && activityFamily(activity.type) === family,
      );
      if (planned.length === 1) assign(planned[0], done);
      else
        planned.forEach((session, index) => {
          if (done[index]) assign(session, [done[index]]);
        });
    }
  }

  return {
    algorithmVersion: matchingAlgorithmVersion,
    matches: matches.sort(
      (first, second) =>
        first.sessionKey.localeCompare(second.sessionKey) ||
        first.activityId.localeCompare(second.activityId),
    ),
  };
}
