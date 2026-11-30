import { describe, expect, it } from "vitest";
import type { PlanSession } from "@/features/plans/model/plan";
import {
  backToBackDays,
  planStructure,
} from "@/features/plans/review/structure";
import { easyRun } from "./plan-fixture";

function run(
  scheduledOn: string,
  minutes: number,
  kind: "long" | "easy",
  sport: "run" | "trail" = "trail",
): PlanSession {
  return {
    ...easyRun(minutes),
    kind,
    sport,
    sessionKey: `s-${scheduledOn}-${kind}`,
    scheduledOn,
  };
}

const issueWeekends = [
  run("2027-01-23", 170, "long"),
  run("2027-01-24", 55, "easy", "run"),
  run("2027-02-13", 190, "long"),
  run("2027-02-14", 70, "easy", "run"),
  run("2027-02-20", 240, "long"),
  run("2027-02-21", 90, "easy", "run"),
  run("2027-02-27", 255, "long"),
  run("2027-02-28", 120, "long"),
];

describe("backToBackDays", () => {
  it("finds only the weekend whose second day is also a long run", () => {
    expect(backToBackDays(issueWeekends)).toEqual([
      {
        firstDay: "2027-02-27",
        secondDay: "2027-02-28",
        firstMinutes: 255,
        secondMinutes: 120,
      },
    ]);
  });

  it("accepts a shorter second long run when it is half of the first", () => {
    expect(
      backToBackDays([
        run("2027-03-06", 150, "long"),
        run("2027-03-07", 75, "long"),
      ]),
    ).toHaveLength(1);
    expect(
      backToBackDays([
        run("2027-03-06", 200, "long"),
        run("2027-03-07", 80, "long"),
      ]),
    ).toEqual([]);
  });

  it("ignores long runs two days apart and non-running sessions", () => {
    expect(
      backToBackDays([
        run("2027-03-06", 150, "long"),
        run("2027-03-08", 150, "long"),
        { ...run("2027-03-07", 150, "long"), sport: "cross" },
      ]),
    ).toEqual([]);
  });
});

describe("planStructure", () => {
  it("gives the peak week and the longest run of the range", () => {
    expect(
      planStructure(issueWeekends, { from: "2027-01-18", to: "2027-02-28" }),
    ).toEqual({
      backToBackDays: [
        {
          firstDay: "2027-02-27",
          secondDay: "2027-02-28",
          firstMinutes: 255,
          secondMinutes: 120,
        },
      ],
      peakWeek: { weekStart: "2027-02-22", minutes: 375 },
      longestRun: { date: "2027-02-27", minutes: 255 },
    });
  });

  it("keeps only the facts inside the range", () => {
    expect(
      planStructure(issueWeekends, { from: "2027-01-18", to: "2027-02-21" }),
    ).toMatchObject({
      backToBackDays: [],
      peakWeek: { weekStart: "2027-02-15", minutes: 330 },
      longestRun: { date: "2027-02-20", minutes: 240 },
    });
  });
});
