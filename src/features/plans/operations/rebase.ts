import { addDays } from "../model/dates";
import type { PlanState } from "../model/plan";
import { computeChangeset } from "./apply";
import type { PlanOperation } from "./operations";

type DateRange = { from: string; to: string };

type Footprint = {
  plan: boolean;
  blockKeys: Set<string>;
  ranges: DateRange[];
};

function day(date: string): DateRange {
  return { from: date, to: date };
}

function week(weekStart: string): DateRange {
  return { from: weekStart, to: addDays(weekStart, 6) };
}

function footprint(before: PlanState, after: PlanState): Footprint {
  const changeset = computeChangeset(before, after);
  const sessions = new Map(
    before.sessions.map((session) => [session.sessionKey, session]),
  );
  const weeks = new Map(before.weeks.map((item) => [item.weekKey, item]));
  const blockKeys = new Set([
    ...changeset.blocks.closed,
    ...changeset.blocks.added.map((block) => block.blockKey),
  ]);
  return {
    plan: changeset.plan !== null,
    blockKeys,
    ranges: [
      ...changeset.sessions.closed.flatMap((key) => {
        const session = sessions.get(key);
        return session ? [day(session.scheduledOn)] : [];
      }),
      ...changeset.sessions.added.map((session) => day(session.scheduledOn)),
      ...changeset.weeks.closed.flatMap((key) => {
        const closed = weeks.get(key);
        return closed ? [week(closed.weekStart)] : [];
      }),
      ...changeset.weeks.added.map((added) => week(added.weekStart)),
    ],
  };
}

function operationRanges(operations: readonly PlanOperation[]): DateRange[] {
  return operations.flatMap((operation) =>
    operation.op === "replace_range" || operation.op === "rewrite_range"
      ? [{ from: operation.from, to: operation.to }]
      : [],
  );
}

function overlaps(first: Footprint, second: Footprint) {
  if (first.plan && second.plan) return true;
  if ([...first.blockKeys].some((key) => second.blockKeys.has(key)))
    return true;
  return first.ranges.some((range) =>
    second.ranges.some(
      (other) => range.from <= other.to && other.from <= range.to,
    ),
  );
}

export function canRebase({
  base,
  current,
  before,
  after,
  operations,
}: {
  base: PlanState;
  current: PlanState;
  before: PlanState;
  after: PlanState;
  operations: readonly PlanOperation[];
}) {
  const intervening = footprint(base, current);
  const own = footprint(before, after);
  return !overlaps(intervening, {
    ...own,
    ranges: [...own.ranges, ...operationRanges(operations)],
  });
}
