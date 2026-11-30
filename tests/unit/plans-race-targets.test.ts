import { describe, expect, it } from "vitest";
import type { PlanState } from "@/features/plans/model/plan";
import { withRaceTargets } from "@/features/plans/model/race-targets";
import { easyRun, planState } from "./plan-fixture";

const raceDay = "2026-11-08";

function withRaceSession(): PlanState {
  const state = planState();
  return {
    ...state,
    sessions: [
      ...state.sessions,
      {
        ...easyRun(600),
        sport: "trail",
        kind: "race",
        title: "Ecotrail 120k",
        terrain: "trail",
        targets: {
          durationSeconds: 36_000,
          distanceMeters: 120_000,
          elevationGainMeters: 1_459,
        },
        sessionKey: "s-2026-11-08-1",
        scheduledOn: raceDay,
      },
    ],
  };
}

const raceSession = (state: PlanState) =>
  state.sessions.find((session) => session.kind === "race")!;

describe("withRaceTargets", () => {
  it("sets the race session's distance and D+ from its race", () => {
    const state = withRaceTargets(withRaceSession(), [
      { date: raceDay, distanceKm: 121.3, elevationGainM: 1_852 },
    ]);
    expect(raceSession(state).targets).toEqual({
      durationSeconds: 36_000,
      distanceMeters: 121_300,
      elevationGainMeters: 1_852,
    });
  });

  it("keeps the session's values the race does not know", () => {
    const state = withRaceTargets(withRaceSession(), [
      { date: raceDay, distanceKm: null, elevationGainM: null },
    ]);
    expect(raceSession(state).targets.elevationGainMeters).toBe(1_459);
    expect(raceSession(state).targets.distanceMeters).toBe(120_000);
  });

  it("leaves the plan untouched without a race on the session's day", () => {
    const base = withRaceSession();
    expect(
      withRaceTargets(base, [
        { date: "2026-11-15", distanceKm: 50, elevationGainM: 2_000 },
      ]),
    ).toBe(base);
  });

  it("never changes a session that is not a race", () => {
    const base = planState();
    expect(
      withRaceTargets(base, [
        { date: "2026-10-25", distanceKm: 21.1, elevationGainM: 300 },
      ]),
    ).toBe(base);
  });
});
