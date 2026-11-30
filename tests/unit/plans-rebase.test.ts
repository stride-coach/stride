import { describe, expect, it } from "vitest";
import { applyOperations } from "@/features/plans/operations/apply";
import type { PlanOperation } from "@/features/plans/operations/operations";
import { canRebase } from "@/features/plans/operations/rebase";
import type { PlanState } from "@/features/plans/model/plan";
import { context, easyRun, planState, rewriteRange } from "./plan-fixture";

function applied(state: PlanState, operations: PlanOperation[]) {
  const result = applyOperations(state, operations, context());
  if (!result.ok) throw new Error(JSON.stringify(result.errors));
  return result.state;
}

function rebase(intervening: PlanOperation[], proposal: PlanOperation[]) {
  const base = planState();
  const active = applied(base, intervening);
  return canRebase({
    base,
    current: active,
    before: active,
    after: applied(active, proposal),
    operations: proposal,
  });
}

const replaceLongRun: PlanOperation = {
  op: "replace_session",
  sessionKey: "s-2026-10-25-1",
  content: easyRun(100),
};

describe("canRebase", () => {
  it("rebases a session change onto a change of another week", () => {
    expect(
      rebase(
        [{ op: "skip_session", sessionKey: "s-2026-10-15-1" }],
        [replaceLongRun],
      ),
    ).toBe(true);
  });

  it("rebases a range rewrite onto a later race-day change outside the range", () => {
    expect(
      rebase(
        [
          {
            op: "replace_session",
            sessionKey: "s-2026-10-15-1",
            content: easyRun(30),
          },
        ],
        [rewriteRange()],
      ),
    ).toBe(true);
    expect(
      rebase(
        [
          rewriteRange({
            from: "2026-10-26",
            to: "2026-11-08",
            weekStarts: ["2026-10-26", "2026-11-02"],
            sessionDates: ["2026-11-01"],
          }),
        ],
        [
          {
            op: "replace_session",
            sessionKey: "s-2026-10-20-1",
            content: easyRun(30),
          },
        ],
      ),
    ).toBe(true);
  });

  it("keeps a proposal stale when it changes the same session", () => {
    expect(
      rebase(
        [
          {
            op: "replace_session",
            sessionKey: "s-2026-10-25-1",
            content: easyRun(80),
          },
        ],
        [replaceLongRun],
      ),
    ).toBe(false);
  });

  it("keeps a proposal stale when another change touched its range", () => {
    expect(
      rebase(
        [{ op: "skip_session", sessionKey: "s-2026-10-22-1" }],
        [rewriteRange()],
      ),
    ).toBe(false);
  });

  it("keeps a proposal stale when its session moves into a changed week", () => {
    expect(
      rebase(
        [
          {
            op: "set_week_targets",
            weekKey: "w-2026-10-19",
            targets: {
              ...planState().weeks[1].targets,
              durationSeconds: 12_000,
            },
          },
        ],
        [
          {
            op: "move_session",
            sessionKey: "s-2026-10-25-1",
            toDate: "2026-10-24",
          },
        ],
      ),
    ).toBe(false);
  });

  it("keeps a proposal stale when both change the plan header", () => {
    expect(
      rebase(
        [{ op: "set_race_role", raceId: "race-b", role: "secondary" }],
        [{ op: "set_race_role", raceId: "race-c", role: "secondary" }],
      ),
    ).toBe(false);
  });
});
