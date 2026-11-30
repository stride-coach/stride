import { describe, expect, it } from "vitest";
import {
  heldWindowDip,
  referenceWeeklySeconds,
} from "@/features/plans/validation/reference";

const minutes = (value: number) => value * 60;

const heldWindow = [
  { weekStart: "2026-10-19", durationSeconds: minutes(230) },
  { weekStart: "2026-10-26", durationSeconds: minutes(180) },
  { weekStart: "2026-11-02", durationSeconds: minutes(120) },
  { weekStart: "2026-11-09", durationSeconds: minutes(122) },
];

const taperedTypes: Record<string, string> = {
  "2026-10-19": "build",
  "2026-10-26": "taper",
  "2026-11-02": "race",
  "2026-11-09": "post_race",
};

describe("referenceWeeklySeconds", () => {
  it("takes the proven share over a post-race four-week mean for an ultra profile", () => {
    const reference = referenceWeeklySeconds({
      weeks: heldWindow,
      provenWeeklySeconds: minutes(262),
      ultra: true,
      weekTypeOf: (weekStart) => taperedTypes[weekStart],
    });
    expect(Math.round(reference / 60)).toBe(236);
  });

  it("takes the last week outside a taper, race or recovery for an ultra profile", () => {
    expect(
      referenceWeeklySeconds({
        weeks: heldWindow,
        provenWeeklySeconds: 0,
        ultra: true,
        weekTypeOf: (weekStart) => taperedTypes[weekStart],
      }),
    ).toBe(minutes(230));
  });

  it("keeps the four-week mean outside an ultra profile", () => {
    expect(
      referenceWeeklySeconds({
        weeks: heldWindow,
        provenWeeklySeconds: minutes(262),
        ultra: false,
        weekTypeOf: (weekStart) => taperedTypes[weekStart],
      }),
    ).toBe(minutes(163));
  });
});

describe("heldWindowDip", () => {
  it("names the race, taper and recovery weeks of the held window", () => {
    expect(
      heldWindowDip({
        weekStarts: heldWindow.map((week) => week.weekStart),
        weekTypeOf: (weekStart) => taperedTypes[weekStart],
        raceDates: [],
      }),
    ).toEqual(["taper", "race", "recovery"]);
  });

  it("flags a race from the race history without a plan", () => {
    expect(
      heldWindowDip({
        weekStarts: heldWindow.map((week) => week.weekStart),
        weekTypeOf: () => undefined,
        raceDates: ["2026-11-08", "2026-12-20", "2026-09-01"],
      }),
    ).toEqual(["race"]);
  });

  it("returns nothing for a window of build weeks", () => {
    expect(
      heldWindowDip({
        weekStarts: heldWindow.map((week) => week.weekStart),
        weekTypeOf: () => "build",
        raceDates: [],
      }),
    ).toEqual([]);
  });
});
