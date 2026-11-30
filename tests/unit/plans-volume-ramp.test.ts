import { describe, expect, it } from "vitest";
import { addDays } from "@/features/plans/model/dates";
import { volumeRamp } from "@/features/plans/validation/ramp";

const hours = (value: number) => value * 3_600;

const recoveryWeeks = new Set(["2026-12-14", "2027-01-04", "2027-02-01"]);

function pathTo(peak: string) {
  const weeks = [];
  for (
    let weekStart = addDays("2026-12-07", 7);
    weekStart <= peak;
    weekStart = addDays(weekStart, 7)
  )
    weeks.push({
      weekStart,
      recovery: recoveryWeeks.has(weekStart),
      plannedSeconds: recoveryWeeks.has(weekStart) ? hours(4) : null,
    });
  return weeks;
}

const previous = [
  { weekStart: "2026-11-09", seconds: hours(5), weekType: "build" },
  { weekStart: "2026-11-16", seconds: hours(5), weekType: "build" },
  { weekStart: "2026-11-23", seconds: hours(4), weekType: "recovery" },
  { weekStart: "2026-11-30", seconds: hours(5), weekType: "build" },
];

describe("volumeRamp", () => {
  it("needs about 8 % per build week from 5 h 20 to 10 h around three recovery weeks", () => {
    const ramp = volumeRamp({
      start: { weekStart: "2026-12-07", seconds: hours(5) + 1_200 },
      peak: { weekStart: "2027-02-22", seconds: hours(10) },
      path: pathTo("2027-02-22"),
      previous,
      ultra: true,
      provenWeeklySeconds: 15_720,
    });
    expect(ramp.buildWeeks).toBe(8);
    expect(ramp.recoveryWeeks).toEqual([...recoveryWeeks]);
    expect(ramp.weeklyIncrease).toBeGreaterThan(0.08);
    expect(ramp.weeklyIncrease).toBeLessThan(0.09);
    expect(ramp.weeklyIncreaseLimit).toBeCloseTo(0.1);
  });

  it("measures the jump after a recovery week against the validator's four-week reference", () => {
    const ramp = volumeRamp({
      start: { weekStart: "2026-12-07", seconds: hours(5) + 1_200 },
      peak: { weekStart: "2027-02-22", seconds: hours(10) },
      path: pathTo("2027-02-22"),
      previous,
      ultra: false,
      provenWeeklySeconds: 0,
    });
    expect(ramp.largestIncrease.weekStart).toBe("2027-01-11");
    expect(ramp.largestIncrease.increase).toBeCloseTo(0.35, 2);
    expect(ramp.largestIncrease.increase).toBeGreaterThan(ramp.weeklyIncrease);
    expect(ramp.withinLimit).toBe(false);
  });

  it("keeps a slow ramp within the limit", () => {
    const ramp = volumeRamp({
      start: { weekStart: "2026-12-07", seconds: hours(5) },
      peak: { weekStart: "2027-02-22", seconds: hours(6) },
      path: pathTo("2027-02-22").map((week) => ({
        ...week,
        plannedSeconds: week.recovery ? hours(5) : null,
      })),
      previous,
      ultra: false,
      provenWeeklySeconds: 0,
    });
    expect(ramp.weeklyIncrease).toBeLessThan(0.03);
    expect(ramp.withinLimit).toBe(true);
  });

  it("puts recovery weeks without a planned volume at three quarters of the last build week", () => {
    const ramp = volumeRamp({
      start: { weekStart: "2026-12-07", seconds: hours(8) },
      peak: { weekStart: "2026-12-21", seconds: hours(8) },
      path: [
        { weekStart: "2026-12-14", recovery: true, plannedSeconds: null },
        { weekStart: "2026-12-21", recovery: false, plannedSeconds: null },
      ],
      previous,
      ultra: false,
      provenWeeklySeconds: 0,
    });
    expect(ramp.weeks.map((week) => week.seconds)).toEqual([
      hours(6),
      hours(8),
    ]);
  });
});
