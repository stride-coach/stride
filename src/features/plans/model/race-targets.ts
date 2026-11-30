import type { PlanState } from "./plan";

export type RaceTargets = {
  date: string;
  distanceKm: number | null;
  elevationGainM: number | null;
};

const maxDistanceMeters = 400_000;
const maxElevationGainMeters = 30_000;

function bounded(value: number | null, scale: number, max: number) {
  return value === null || !(value >= 0)
    ? null
    : Math.min(Math.round(value * scale), max);
}

export function withRaceTargets(
  state: PlanState,
  races: RaceTargets[],
): PlanState {
  let changed = false;
  const sessions = state.sessions.map((session) => {
    if (session.kind !== "race") return session;
    const race = races.find((item) => item.date === session.scheduledOn);
    if (!race) return session;
    const distanceMeters =
      bounded(race.distanceKm, 1000, maxDistanceMeters) ??
      session.targets.distanceMeters;
    const elevationGainMeters =
      bounded(race.elevationGainM, 1, maxElevationGainMeters) ??
      session.targets.elevationGainMeters;
    if (
      distanceMeters === session.targets.distanceMeters &&
      elevationGainMeters === session.targets.elevationGainMeters
    )
      return session;
    changed = true;
    return {
      ...session,
      targets: { ...session.targets, distanceMeters, elevationGainMeters },
    };
  });
  return changed ? { ...state, sessions } : state;
}
