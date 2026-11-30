import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { addDays } from "@/features/plans/model/dates";
import type { Fact } from "../../src/features/coach/memory";
import type { StoredPlan } from "../../src/server/plans/stored";
import type { OnboardingContext } from "../../src/server/onboarding/context";
import {
  checkinFixture,
  fixtureToday,
  planningInputFixture,
  predictionFixture,
  profileFixture,
} from "./coaching-tools-fixture";
import { easyRun, planState } from "./plan-fixture";

vi.mock("server-only", () => ({}));

const sources = vi.hoisted(() => ({
  readActivePlan: vi.fn(),
  loadPlanningInput: vi.fn(),
  readProfile: vi.fn(),
  readPlanningConstraints: vi.fn(),
  readSessionMatches: vi.fn(),
}));

vi.mock("../../src/server/plans/stored", () => ({
  readActivePlan: sources.readActivePlan,
}));
vi.mock("../../src/server/plans/draft", () => ({
  loadPlanningInput: sources.loadPlanningInput,
}));
vi.mock("../../src/server/onboarding/profile", () => ({
  readProfile: sources.readProfile,
}));
vi.mock("../../src/server/plans/constraints", () => ({
  readPlanningConstraints: sources.readPlanningConstraints,
}));
vi.mock("../../src/server/plans/matches", () => ({
  readSessionMatches: sources.readSessionMatches,
}));

import {
  athleteContextSchema,
  buildAthleteContext,
  contextPacketBudgetBytes,
} from "../../src/server/coaching/tools/athlete-context";
import {
  toolErrorCodes,
  toolErrorMessages,
} from "../../src/server/coaching/tools/errors";
import { progressStatus } from "../../src/server/coaching/tools/plan-progress";
import {
  agentTools,
  coachingTools,
  parseToolInput,
  runCustomTool,
  toolAllowed,
} from "../../src/server/coaching/tools/registry";
import { askAthleteTool } from "../../src/server/coaching/tools/ask-athlete";
import { attachBlocksTool } from "../../src/server/coaching/tools/attach-blocks";

const athlete = "a0000000-0000-4000-8000-00000000000a";
const proposalId = "c0000000-0000-4000-8000-00000000000c";
const activityId = "d0000000-0000-4000-8000-00000000000d";

type Result = { data: unknown; error: unknown };
type Call = { table: string; steps: [string, ...unknown[]][] };

function fakeClient(
  tables: Record<string, Result>,
  rpc: Result = { data: null, error: null },
) {
  const calls: Call[] = [];
  const client = {
    from(table: string) {
      const call: Call = { table, steps: [] };
      calls.push(call);
      const result = tables[table] ?? { data: [], error: null };
      const builder: object = new Proxy(
        {},
        {
          get(_target, property: string) {
            if (property === "then")
              return (resolve: (value: Result) => void) => resolve(result);
            return (...args: unknown[]) => {
              call.steps.push([property, ...args]);
              return builder;
            };
          },
        },
      );
      return builder;
    },
    rpc: vi.fn<(name: string, params?: unknown) => Promise<Result>>(
      async () => rpc,
    ),
  };
  return { calls, client };
}

function contextWith(client: unknown) {
  return { userId: athlete, client } as unknown as OnboardingContext;
}

function storedPlan(overrides: Partial<StoredPlan> = {}): StoredPlan {
  return {
    planId: "e0000000-0000-4000-8000-00000000000e",
    status: "active",
    activeVersion: 3,
    version: 3,
    versionSummary: null,
    state: planState(),
    ...overrides,
  };
}

function scopedToAthlete(call: Call) {
  return call.steps.some(
    ([method, column, value]) =>
      method === "eq" && column === "user_id" && value === athlete,
  );
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-10-16T08:00:00Z"));
  sources.readActivePlan.mockResolvedValue(storedPlan());
  sources.readPlanningConstraints.mockResolvedValue({
    timeZone: "Europe/Paris",
    maxWeeklyMinutes: null,
    unavailablePeriods: [],
  });
  sources.readSessionMatches.mockResolvedValue([]);
  sources.loadPlanningInput.mockResolvedValue({
    today: fixtureToday,
    input: planningInputFixture(),
  });
  sources.readProfile.mockResolvedValue({
    values: profileFixture(),
    revision: 1,
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("tool registry", () => {
  it("declares each tool once with strict inputs and no athlete identifiers", () => {
    const names = coachingTools.map((tool) => tool.name);
    expect(new Set(names).size).toBe(names.length);
    for (const tool of coachingTools) {
      const schema = z.toJSONSchema(tool.input, { io: "input" });
      expect(schema.additionalProperties, tool.name).toBe(false);
      expect(
        Object.keys(schema.properties ?? {}).filter((key) =>
          /user|athlete/i.test(key),
        ),
        tool.name,
      ).toEqual([]);
      expect(tool.input.safeParse({ user_id: athlete }).success).toBe(false);
    }
  });

  it("exposes only registered tools to each agent, health tools included for both", () => {
    for (const names of Object.values(agentTools))
      for (const name of names) expect(names).toContain(name);
    expect(agentTools.coach).toEqual(
      expect.arrayContaining([
        "read_plan_progress",
        "read_plan_history",
        "read_health_reports",
      ]),
    );
    expect(agentTools.medical).toEqual([
      "read_athlete_context",
      "read_health_reports",
      "ask_athlete",
      "message_athlete",
      "attach_blocks",
      "record_condition_report",
      "update_condition_report",
    ]);
    expect(agentTools.coach).not.toContain("record_condition_report");
    expect(agentTools.coach).toContain("record_athlete_fact");
    for (const agent of [
      "medical",
      "director",
      "strategist",
      "nutritionist",
    ] as const)
      expect(agentTools[agent]).not.toContain("record_athlete_fact");
  });

  it("offers the blocks tool to every agent and rejects unsafe or empty blocks", async () => {
    for (const agent of Object.keys(agentTools) as (keyof typeof agentTools)[])
      expect(toolAllowed(agent, "attach_blocks")).toBe(true);
    expect(
      attachBlocksTool.input.safeParse({ links: ["https://example.com"] })
        .success,
    ).toBe(false);
    const outcome = await runCustomTool({} as never, "attach_blocks", {});
    expect(outcome.ok).toBe(false);
  });

  it("lets only the Coach report a step and stores it for the thread", async () => {
    expect(toolAllowed("coach", "report_step")).toBe(true);
    expect(toolAllowed("medical", "report_step")).toBe(false);
    const { calls, client } = fakeClient({
      coach_sessions: { data: null, error: null },
    });
    const outcome = await runCustomTool(
      { ...contextWith(client), coachSessionId: proposalId },
      "report_step",
      { step: 2, total: 4, label: "semaines de récupération" },
    );
    expect(outcome).toEqual({ ok: true, content: { step: 2, total: 4 } });
    expect(calls[0].steps[0]).toEqual([
      "update",
      {
        writing_step: { step: 2, total: 4, label: "semaines de récupération" },
      },
    ]);
    expect(scopedToAthlete(calls[0])).toBe(true);
    const invalid = await runCustomTool(contextWith(client), "report_step", {
      step: 5,
      total: 4,
      label: "x",
    });
    expect(invalid.ok).toBe(false);
  });

  it("has a French message for every error code", () => {
    for (const code of toolErrorCodes)
      expect(toolErrorMessages[code]).toMatch(/[a-zé]/);
  });

  it("answers unknown_tool for a name outside the registry", async () => {
    const outcome = await runCustomTool(contextWith({}), "run_sql", {});
    expect(outcome).toEqual({
      ok: false,
      content: { code: "unknown_tool", message: "Outil inconnu." },
    });
  });

  it("rejects invalid input with invalid_input before touching data", async () => {
    const outcome = await runCustomTool(
      contextWith({}),
      "read_health_reports",
      {
        days: 90,
      },
    );
    expect(outcome.ok).toBe(false);
    expect(outcome.content).toMatchObject({
      code: "invalid_input",
      message: toolErrorMessages.invalid_input,
    });
    expect(sources.readPlanningConstraints).not.toHaveBeenCalled();
  });

  it("validates ask_athlete input while the session keeps answering it", async () => {
    expect(() =>
      parseToolInput(askAthleteTool, {
        question: "Douleur ?",
        asked_for: "medical",
      }),
    ).toThrow();
    expect(() =>
      parseToolInput(askAthleteTool, {
        question: "Douleur ?",
        options: ["Oui"],
      }),
    ).toThrow();
    expect(
      parseToolInput(askAthleteTool, { question: " As-tu mal au genou ? " }),
    ).toEqual({ question: "As-tu mal au genou ?" });
    expect(
      parseToolInput(askAthleteTool, {
        question: "Où as-tu mal ?",
        options: ["Sur l’os", "Le long du tibia"],
      }),
    ).toEqual({
      question: "Où as-tu mal ?",
      options: ["Sur l’os", "Le long du tibia"],
    });
    const outcome = await runCustomTool(contextWith({}), "ask_athlete", {
      question: "As-tu mal au genou ?",
    });
    expect(outcome.content).toMatchObject({ code: "tool_unavailable" });
  });

  it("hides handler output that fails its schema behind tool_unavailable", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});
    sources.readActivePlan.mockResolvedValue(storedPlan({ activeVersion: 0 }));
    const { client } = fakeClient({});
    const outcome = await runCustomTool(
      contextWith(client),
      "read_active_plan",
      {
        from: "2026-10-12",
        to: "2026-10-18",
      },
    );
    expect(outcome).toEqual({
      ok: false,
      content: {
        code: "tool_unavailable",
        message: toolErrorMessages.tool_unavailable,
      },
    });
    expect(logged).toHaveBeenCalledWith(
      "Coaching tool output failed its schema",
      expect.objectContaining({ tool: "read_active_plan" }),
    );
  });
});

describe("read_active_plan", () => {
  it("returns the weeks and sessions of the range", async () => {
    const { client } = fakeClient({});
    const outcome = await runCustomTool(
      contextWith(client),
      "read_active_plan",
      {
        from: "2026-10-12",
        to: "2026-10-18",
      },
    );
    expect(outcome.ok).toBe(true);
    const content = outcome.content as {
      today: string;
      plan: { version: number };
      weeks: unknown[];
      sessions: { sessionKey: string }[];
    };
    expect(content.today).toBe("2026-10-16");
    expect(content.plan.version).toBe(3);
    expect(content.weeks).toHaveLength(1);
    expect(content.sessions.map((session) => session.sessionKey)).toEqual([
      "s-2026-10-13-1",
      "s-2026-10-15-1",
    ]);
  });

  it("tells which recent proposals were applied and which went stale", async () => {
    const { calls, client } = fakeClient({
      plan_proposals: {
        data: [
          {
            id: proposalId,
            title: "Bloc spécifique trail",
            status: "stale",
            base_version: 2,
            applied_version: null,
            updated_at: "2026-10-15T09:00:00Z",
          },
          {
            id: activityId,
            title: "Course du 20 mars",
            status: "applied",
            base_version: 2,
            applied_version: 3,
            updated_at: "2026-10-15T08:00:00Z",
          },
        ],
        error: null,
      },
    });
    const outcome = await runCustomTool(
      contextWith(client),
      "read_active_plan",
      {
        from: "2026-10-12",
        to: "2026-10-18",
      },
    );
    expect(outcome.ok).toBe(true);
    expect(
      (outcome.content as { recentProposals: unknown }).recentProposals,
    ).toEqual([
      {
        id: proposalId,
        title: "Bloc spécifique trail",
        status: "stale",
        baseVersion: 2,
        appliedVersion: null,
        decidedAt: "2026-10-15T09:00:00Z",
      },
      {
        id: activityId,
        title: "Course du 20 mars",
        status: "applied",
        baseVersion: 2,
        appliedVersion: 3,
        decidedAt: "2026-10-15T08:00:00Z",
      },
    ]);
    const call = calls.find((item) => item.table === "plan_proposals");
    expect(call && scopedToAthlete(call)).toBe(true);
    expect(call?.steps).toContainEqual(["eq", "plan_id", storedPlan().planId]);
  });

  it.each([
    [{ from: "2026-10-12", to: "2026-12-12" }],
    [{ from: "2026-10-18", to: "2026-10-12" }],
  ])("rejects a range over 42 days or reversed: %o", async (input) => {
    const outcome = await runCustomTool(
      contextWith({}),
      "read_active_plan",
      input,
    );
    expect(outcome.content).toMatchObject({ code: "invalid_input" });
  });

  it.each(["read_active_plan", "read_plan_progress"])(
    "%s answers no_active_plan without a plan",
    async (name) => {
      sources.readActivePlan.mockResolvedValue(null);
      const outcome = await runCustomTool(contextWith({}), name, {
        from: "2026-10-12",
        to: "2026-10-18",
      });
      expect(outcome).toEqual({
        ok: false,
        content: { code: "no_active_plan", message: "Aucun plan actif." },
      });
    },
  );
});

describe("compute_volume_ramp", () => {
  it("computes the even increase from a plan week to a requested peak", async () => {
    const outcome = await runCustomTool(
      contextWith({}),
      "compute_volume_ramp",
      { from: "2026-10-19", to: "2026-11-02", peakMinutes: 200 },
    );
    expect(outcome.ok).toBe(true);
    expect(outcome.content).toMatchObject({
      fromWeek: "2026-10-19",
      peakWeek: "2026-11-02",
      startMinutes: 190,
      peakMinutes: 200,
      buildWeeks: 2,
      recoveryWeeks: [],
      weeklyIncreasePct: 2.6,
      weeklyIncreaseLimitPct: 10,
      strongIncreaseLimitPct: 30,
    });
    expect(toolAllowed("coach", "compute_volume_ramp")).toBe(true);
  });

  it.each([
    [{ from: "2026-10-19", to: "2026-11-02" }],
    [{ from: "2026-10-19", to: "2026-11-02", peakMinutes: 200, peakKm: 40 }],
    [{ from: "2026-10-20", to: "2026-11-02", peakMinutes: 200 }],
    [{ from: "2026-11-02", to: "2026-10-19", peakMinutes: 200 }],
  ])("rejects an ambiguous or reversed request: %o", async (input) => {
    const outcome = await runCustomTool(
      contextWith({}),
      "compute_volume_ramp",
      input,
    );
    expect(outcome.content).toMatchObject({ code: "invalid_input" });
  });
});

describe("read_plan_progress", () => {
  it("reports each session's status and the matched activity, omitting absent values", async () => {
    sources.readSessionMatches.mockResolvedValue([
      {
        sessionKey: "s-2026-10-13-1",
        activityId,
        method: "auto",
        status: "completed",
        confidence: 0.9,
        compliance: { duration: 1, distance: null, intensity: null },
        algorithmVersion: "match-v1",
      },
      {
        sessionKey: "s-2026-10-25-1",
        activityId: null,
        method: "athlete",
        status: "dismissed",
        confidence: 1,
        compliance: { duration: null, distance: null, intensity: null },
        algorithmVersion: null,
      },
    ]);
    const { calls, client } = fakeClient({
      provider_activities: {
        data: [
          {
            id: activityId,
            provider: "garmin",
            activity_type: "running",
            started_at: "2026-10-13T16:00:00Z",
            local_started_at: "2026-10-13T18:00:00",
            duration_seconds: 2_712.4,
            distance_meters: 9_050,
            elevation_gain_meters: null,
          },
        ],
        error: null,
      },
    });
    const outcome = await runCustomTool(
      contextWith(client),
      "read_plan_progress",
      {
        from: "2026-10-12",
        to: "2026-10-25",
      },
    );
    expect(outcome.ok).toBe(true);
    const { sessions } = outcome.content as {
      sessions: { key: string; status: string; activities?: unknown[] }[];
    };
    expect(sessions.map((session) => [session.key, session.status])).toEqual([
      ["s-2026-10-13-1", "completed"],
      ["s-2026-10-15-1", "missed"],
      ["s-2026-10-20-1", "upcoming"],
      ["s-2026-10-22-1", "upcoming"],
      ["s-2026-10-25-1", "dismissed"],
    ]);
    expect(sessions[0]).toEqual({
      key: "s-2026-10-13-1",
      date: "2026-10-13",
      title: "Footing",
      kind: "easy",
      family: "run",
      isKey: false,
      status: "completed",
      planned: { durationSeconds: 2_700 },
      activities: [
        {
          type: "running",
          durationSeconds: 2_712,
          distanceMeters: 9_050,
          source: "garmin",
          asOf: "2026-10-13",
        },
      ],
    });
    expect(sessions[4].activities).toBeUndefined();
    expect(JSON.stringify(outcome.content)).not.toContain("null");
    expect(calls.every(scopedToAthlete)).toBe(true);
  });

  it("marks rest days and keeps today's unmatched session upcoming", () => {
    const [easy] = planState().sessions;
    expect(
      progressStatus(
        { ...easy, sport: "rest", kind: "rest" },
        undefined,
        "2026-10-20",
      ),
    ).toBe("rest");
    expect(progressStatus(easy, undefined, easy.scheduledOn)).toBe("upcoming");
    expect(progressStatus(easy, undefined, "2026-10-14")).toBe("missed");
    expect(progressStatus(easy, "partial", "2026-10-14")).toBe("partial");
  });
});

describe("read_plan_history", () => {
  const proposal = {
    id: proposalId,
    title: "Séance allégée",
    summary: "Footing raccourci",
    rationale: null,
    scope: "session",
    origin: "recovery",
    status: "applied",
    operations: [{ op: "skip_session", sessionKey: "s-2026-10-15-1" }],
    base_version: 2,
    applied_version: 3,
    created_at: "2026-10-14T08:00:00Z",
    updated_at: "2026-10-14T09:00:00Z",
    validation: null,
    specialist_opinions: [
      { specialist: "medical", verdict: "compatible", summary: "ok" },
    ],
  };

  it("returns proposals with their decisions, newest first, without nulls", async () => {
    const { calls, client } = fakeClient({
      plan_proposals: { data: [proposal], error: null },
      plan_decisions: {
        data: [
          {
            proposal_id: proposalId,
            decision: "applied",
            actor: "system",
            note: null,
            resulting_version: 3,
            created_at: "2026-10-14T09:00:00Z",
          },
          {
            proposal_id: proposalId,
            decision: "accepted",
            actor: "athlete",
            note: null,
            resulting_version: null,
            created_at: "2026-10-14T08:30:00Z",
          },
        ],
        error: null,
      },
    });
    const outcome = await runCustomTool(
      contextWith(client),
      "read_plan_history",
      {
        status: "applied",
      },
    );
    expect(outcome).toEqual({
      ok: true,
      content: {
        proposals: [
          {
            id: proposalId,
            title: "Séance allégée",
            summary: "Footing raccourci",
            scope: "session",
            origin: "recovery",
            status: "applied",
            operations: proposal.operations,
            baseVersion: 2,
            appliedVersion: 3,
            createdAt: proposal.created_at,
            updatedAt: proposal.updated_at,
            specialistOpinions: proposal.specialist_opinions,
            decisions: [
              {
                decision: "accepted",
                actor: "athlete",
                at: "2026-10-14T08:30:00Z",
              },
              {
                decision: "applied",
                actor: "system",
                at: "2026-10-14T09:00:00Z",
                resultingVersion: 3,
              },
            ],
          },
        ],
      },
    });
    expect(calls.every(scopedToAthlete)).toBe(true);
    expect(calls[0].steps).toContainEqual(["eq", "status", "applied"]);
    expect(calls[0].steps).toContainEqual([
      "order",
      "created_at",
      { ascending: false },
    ]);
    expect(calls[0].steps).toContainEqual(["limit", 5]);
  });

  it("answers without an active plan and summarizes new-plan operations", async () => {
    sources.readActivePlan.mockResolvedValue(null);
    const { client } = fakeClient({
      plan_proposals: {
        data: [
          {
            ...proposal,
            scope: "new_plan",
            status: "ready",
            base_version: null,
            applied_version: null,
            operations: [{ op: "create_plan", state: planState() }],
            specialist_opinions: [],
          },
        ],
        error: null,
      },
      plan_decisions: { data: [], error: null },
    });
    const outcome = await runCustomTool(
      contextWith(client),
      "read_plan_history",
      {},
    );
    expect(outcome.ok).toBe(true);
    expect(outcome.content).toMatchObject({
      proposals: [
        {
          scope: "new_plan",
          operations: [
            {
              op: "create_plan",
              title: "Marathon de Paris",
              startsOn: "2026-10-12",
              endsOn: "2026-11-08",
              weeks: 4,
              sessions: 5,
            },
          ],
        },
      ],
    });
    expect(JSON.stringify(outcome.content)).not.toContain("structure");
    expect(sources.readActivePlan).not.toHaveBeenCalled();
  });

  it("answers not_found for a proposal id the athlete does not own", async () => {
    const { client } = fakeClient({
      plan_proposals: { data: [], error: null },
    });
    const outcome = await runCustomTool(
      contextWith(client),
      "read_plan_history",
      {
        proposalId,
      },
    );
    expect(outcome.content).toEqual({
      code: "not_found",
      message: toolErrorMessages.not_found,
    });
  });

  it("never leaks a database message", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { client } = fakeClient({
      plan_proposals: {
        data: null,
        error: { message: 'relation "plan_proposals" permission denied' },
      },
    });
    const outcome = await runCustomTool(
      contextWith(client),
      "read_plan_history",
      {},
    );
    expect(outcome.content).toEqual({
      code: "tool_unavailable",
      message: toolErrorMessages.tool_unavailable,
    });
  });
});

describe("create_plan_proposal", () => {
  const proposal = {
    title: "Footing décalé",
    summary: "Le footing passe à jeudi.",
    rationale: "Jambes lourdes au check-in.",
    origin: "recovery",
    specialist_opinions: [],
  };

  it("answers not_found for a session key outside the athlete's plan", async () => {
    const outcome = await runCustomTool(
      contextWith(fakeClient({}).client),
      "create_plan_proposal",
      {
        ...proposal,
        operations: [{ op: "skip_session", sessionKey: "s-other" }],
      },
    );
    expect(outcome.content).toMatchObject({
      code: "not_found",
      details: { keys: ["s-other"] },
    });
  });

  it("rejects back-to-back days the sessions do not contain", async () => {
    const { client } = fakeClient(
      {},
      { data: { id: proposalId, status: "ready" }, error: null },
    );
    const outcome = await runCustomTool(
      contextWith(client),
      "create_plan_proposal",
      {
        ...proposal,
        operations: [
          {
            op: "move_session",
            sessionKey: "s-2026-10-20-1",
            toDate: "2026-10-21",
          },
        ],
        backToBackDays: ["2026-10-24"],
      },
    );
    expect(outcome).toMatchObject({
      ok: false,
      content: {
        code: "validation_failed",
        details: {
          reason: "structure_mismatch",
          claimedBackToBackDays: ["2026-10-24"],
          backToBackDays: [],
        },
      },
    });
    expect(client.rpc).not.toHaveBeenCalled();
  });

  it("stores a valid proposal and returns its id", async () => {
    const { client } = fakeClient(
      {},
      { data: { id: proposalId, status: "ready" }, error: null },
    );
    const outcome = await runCustomTool(
      contextWith(client),
      "create_plan_proposal",
      {
        ...proposal,
        operations: [
          {
            op: "move_session",
            sessionKey: "s-2026-10-20-1",
            toDate: "2026-10-21",
          },
        ],
      },
    );
    expect(outcome).toEqual({
      ok: true,
      content: {
        proposalId,
        status: "ready",
        structure: {
          backToBackDays: [],
          peakWeek: { weekStart: "2026-10-19", minutes: 190 },
          longestRun: { date: "2026-10-25", minutes: 90 },
        },
        note: "The athlete must approve this proposal in the app.",
      },
    });
    expect(client.rpc).toHaveBeenCalledWith(
      "submit_plan_proposal",
      expect.objectContaining({
        p_scope: "session",
        p_target_keys: ["s-2026-10-20-1"],
      }),
    );
  });

  it("passes who led the proposal and who initiated it, and leaves them out otherwise", async () => {
    const run = async (extra: object) => {
      const { client } = fakeClient(
        {},
        { data: { id: proposalId, status: "ready" }, error: null },
      );
      const outcome = await runCustomTool(
        contextWith(client),
        "create_plan_proposal",
        {
          ...proposal,
          ...extra,
          operations: [
            {
              op: "move_session",
              sessionKey: "s-2026-10-20-1",
              toDate: "2026-10-21",
            },
          ],
        },
      );
      return { outcome, client };
    };
    const given = await run({ led_by: "medical", initiated_by: "athlete" });
    expect(given.client.rpc).toHaveBeenCalledWith(
      "submit_plan_proposal",
      expect.objectContaining({
        p_led_by: "medical",
        p_initiated_by: "athlete",
      }),
    );
    const omitted = await run({});
    expect(omitted.outcome).toMatchObject({ ok: true });
    const sent = omitted.client.rpc.mock.calls[0][1];
    expect(JSON.stringify(sent)).not.toContain("p_led_by");
    expect(JSON.stringify(sent)).not.toContain("p_initiated_by");
    const unknown = await run({ led_by: "wizard" });
    expect(unknown.outcome).toMatchObject({ ok: false });
    expect(unknown.client.rpc).not.toHaveBeenCalled();
  });

  it("links the proposal to the coach session that submitted it", async () => {
    const { client } = fakeClient(
      {},
      { data: { id: proposalId, status: "ready" }, error: null },
    );
    const coachSessionId = "c0000000-0000-4000-8000-00000000000c";
    await runCustomTool(
      { ...contextWith(client), coachSessionId },
      "create_plan_proposal",
      {
        ...proposal,
        operations: [{ op: "skip_session", sessionKey: "s-2026-10-20-1" }],
      },
    );
    expect(client.rpc).toHaveBeenCalledWith(
      "submit_plan_proposal",
      expect.objectContaining({ p_coach_session_id: coachSessionId }),
    );
  });

  it("refuses a race role for a race outside the plan's dates", async () => {
    const outcome = await runCustomTool(
      contextWith(fakeClient({}).client),
      "create_plan_proposal",
      {
        ...proposal,
        operations: [
          {
            op: "set_race_role",
            raceId: "22222222-2222-4222-8222-222222222222",
            role: "preparation",
          },
        ],
      },
    );
    expect(outcome.content).toMatchObject({
      code: "validation_failed",
      details: { reason: "race_outside_plan" },
    });
  });

  it("checks replaced session content strictly", async () => {
    const outcome = await runCustomTool(
      contextWith(fakeClient({}).client),
      "create_plan_proposal",
      {
        ...proposal,
        operations: [
          {
            op: "replace_session",
            sessionKey: "s-2026-10-20-1",
            content: { title: "x" },
          },
        ],
      },
    );
    expect(outcome.content).toMatchObject({ code: "invalid_input" });
  });

  it("refuses a race session with warm-up or cool-down steps", async () => {
    const { client } = fakeClient({});
    const race = easyRun(43);
    const outcome = await runCustomTool(
      contextWith(client),
      "create_plan_proposal",
      {
        ...proposal,
        operations: [
          {
            op: "add_session",
            session: {
              scheduledOn: "2026-10-22",
              content: {
                ...race,
                kind: "race",
                targets: { ...race.targets, durationSeconds: 58 * 60 },
                structure: [
                  {
                    type: "warmup",
                    end: { kind: "time", seconds: 900 },
                    target: { kind: "none" },
                    intensity: "easy",
                  },
                  ...race.structure,
                ],
              },
            },
          },
        ],
      },
    );
    expect(outcome.content).toMatchObject({
      code: "invalid_input",
      details: [{ path: "operations.0" }],
    });
    expect(client.rpc).not.toHaveBeenCalled();
  });

  it("adds a session on a busy day and targets the new key", async () => {
    const { client } = fakeClient(
      {},
      { data: { id: proposalId, status: "ready" }, error: null },
    );
    const outcome = await runCustomTool(
      contextWith(client),
      "create_plan_proposal",
      {
        ...proposal,
        operations: [
          {
            op: "add_session",
            session: { scheduledOn: "2026-10-22", content: easyRun(30) },
          },
        ],
      },
    );
    expect(outcome.ok).toBe(true);
    expect(client.rpc).toHaveBeenCalledWith(
      "submit_plan_proposal",
      expect.objectContaining({
        p_target_keys: ["s-2026-10-22-2"],
        p_preview: expect.objectContaining({
          sessions: {
            closed: [],
            added: [expect.objectContaining({ sessionKey: "s-2026-10-22-2" })],
          },
        }),
      }),
    );
  });

  it("refuses an added session before today", async () => {
    const outcome = await runCustomTool(
      contextWith(fakeClient({}).client),
      "create_plan_proposal",
      {
        ...proposal,
        operations: [
          {
            op: "add_session",
            session: { scheduledOn: "2026-10-14", content: easyRun(30) },
          },
        ],
      },
    );
    expect(outcome.content).toMatchObject({ code: "validation_failed" });
  });

  it("refuses an added session outside the plan", async () => {
    const outcome = await runCustomTool(
      contextWith(fakeClient({}).client),
      "create_plan_proposal",
      {
        ...proposal,
        operations: [
          {
            op: "add_session",
            session: { scheduledOn: "2027-06-01", content: easyRun(30) },
          },
        ],
      },
    );
    expect(outcome.content).toMatchObject({ code: "validation_failed" });
  });

  it("checks added session content strictly", async () => {
    const outcome = await runCustomTool(
      contextWith(fakeClient({}).client),
      "create_plan_proposal",
      {
        ...proposal,
        operations: [
          {
            op: "add_session",
            session: {
              scheduledOn: "2026-10-22",
              content: {
                ...easyRun(30),
                targets: { ...easyRun(30).targets, durationSeconds: 2_700 },
              },
            },
          },
        ],
      },
    );
    expect(outcome.content).toMatchObject({ code: "invalid_input" });
  });

  it("hides the raw message of a failed submission", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { client } = fakeClient(
      {},
      {
        data: null,
        error: { message: "duplicate key value violates unique constraint" },
      },
    );
    const outcome = await runCustomTool(
      contextWith(client),
      "create_plan_proposal",
      {
        ...proposal,
        operations: [{ op: "skip_session", sessionKey: "s-2026-10-20-1" }],
      },
    );
    expect(outcome.content).toEqual({
      code: "tool_unavailable",
      message: toolErrorMessages.tool_unavailable,
    });
  });
});

describe("extend_plan", () => {
  const raceId = "44444444-4444-4444-8444-444444444444";
  const step = (minutes: number, intensity: "easy" | "threshold") => ({
    type: "work" as const,
    minutes,
    intensity,
    target: intensity === "easy" ? "hr 130-145" : "pace 4:10-4:20",
  });
  const session = (date: string, kind: "easy" | "race", minutes: number) => ({
    date,
    sport: "run" as const,
    kind,
    title: kind === "race" ? "Trail de novembre" : "Footing",
    purpose: kind === "race" ? "Course ajoutée" : "Entretenir",
    key: kind === "race",
    km: kind === "race" ? 21 : 7,
    elevationGainMeters: null,
    terrain: "road" as const,
    steps: [step(minutes, kind === "race" ? "threshold" : "easy")],
  });
  const extension = {
    title: "Ajoute le trail de novembre",
    summary: "Le plan continue jusqu’au 22/11/2026.",
    rationale: "Course ajoutée deux semaines après le marathon.",
    raceId,
    role: "secondary",
    endsOn: "2026-11-22",
    weeks: [
      {
        weekStart: "2026-11-09",
        phase: "recovery",
        notes: null,
        sessions: [session("2026-11-11", "easy", 35)],
      },
      {
        weekStart: "2026-11-16",
        phase: "race",
        notes: null,
        sessions: [
          session("2026-11-18", "easy", 30),
          session("2026-11-22", "race", 110),
        ],
      },
    ],
    specialist_opinions: [],
  };

  beforeEach(() => {
    const input = planningInputFixture();
    sources.loadPlanningInput.mockResolvedValue({
      today: fixtureToday,
      input: {
        ...input,
        races: [
          ...input.races,
          {
            id: raceId,
            name: "Trail de novembre",
            date: "2026-11-22",
            distanceKm: 21,
            elevationGainM: null,
            kind: "road",
            priority: "B",
            targetSeconds: null,
          },
        ],
      },
    });
  });

  it("stores the extension as a plan-scope proposal", async () => {
    const { client } = fakeClient(
      {},
      { data: { id: proposalId, status: "ready" }, error: null },
    );
    const outcome = await runCustomTool(
      contextWith(client),
      "extend_plan",
      extension,
    );
    expect(outcome).toMatchObject({
      ok: true,
      content: { proposalId, addedWeeks: 2, addedSessions: 3 },
    });
    expect(client.rpc).toHaveBeenCalledWith(
      "submit_plan_proposal",
      expect.objectContaining({
        p_scope: "plan",
        p_origin: "race",
        p_base_version: 3,
        p_target_keys: ["plan:end"],
        p_operations: [
          expect.objectContaining({
            op: "extend_plan",
            previousEndsOn: "2026-11-08",
            endsOn: "2026-11-22",
            raceId,
            role: "secondary",
          }),
        ],
      }),
    );
  });

  it("rejects a race that is not after the current end", async () => {
    const outcome = await runCustomTool(
      contextWith(fakeClient({}).client),
      "extend_plan",
      { ...extension, raceId: "22222222-2222-4222-8222-222222222222" },
    );
    expect(outcome.content).toMatchObject({
      code: "validation_failed",
      details: { reason: "race_outside_extension" },
    });
  });

  it("returns invalid_plan for malformed weeks", async () => {
    const outcome = await runCustomTool(
      contextWith(fakeClient({}).client),
      "extend_plan",
      { ...extension, weeks: [{ weekStart: "2026-11-09" }] },
    );
    expect(outcome.content).toMatchObject({ code: "invalid_plan" });
  });
});

describe("rewrite_plan_range", () => {
  const easy = (date: string, minutes: number) => ({
    date,
    sport: "run" as const,
    kind: "easy" as const,
    title: "Footing",
    purpose: "Entretenir",
    key: false,
    km: 8,
    elevationGainMeters: null,
    terrain: "road" as const,
    steps: [
      {
        type: "work" as const,
        minutes,
        intensity: "easy" as const,
        target: "hr 130-145",
      },
    ],
  });
  const rewrite = {
    title: "Refais la fin du plan",
    summary: "Les deux dernières semaines sont réécrites.",
    rationale: "Le début du plan te convient, seule la fin change.",
    origin: "training",
    from: "2026-10-26",
    to: "2026-11-08",
    raceId: null,
    weeks: [
      {
        weekStart: "2026-10-26",
        phase: "build",
        notes: "Volume stable",
        sessions: [easy("2026-10-27", 45), easy("2026-10-29", 50)],
      },
      {
        weekStart: "2026-11-02",
        phase: "recovery",
        notes: null,
        sessions: [easy("2026-11-04", 40)],
      },
    ],
    specialist_opinions: [],
  };

  beforeEach(() => {
    sources.loadPlanningInput.mockResolvedValue({
      today: fixtureToday,
      input: planningInputFixture(),
    });
  });

  it("stores the rewrite as one plan-scope proposal targeting the rewritten weeks", async () => {
    const { client } = fakeClient(
      {},
      { data: { id: proposalId, status: "ready" }, error: null },
    );
    const outcome = await runCustomTool(
      contextWith(client),
      "rewrite_plan_range",
      rewrite,
    );
    expect(outcome).toMatchObject({
      ok: true,
      content: {
        proposalId,
        rewrittenWeeks: 2,
        replacedSessions: 0,
        newSessions: 3,
      },
    });
    expect(client.rpc).toHaveBeenCalledWith(
      "submit_plan_proposal",
      expect.objectContaining({
        p_scope: "plan",
        p_origin: "training",
        p_base_version: 3,
        p_target_keys: ["week:w-2026-10-26", "week:w-2026-11-02"],
        p_operations: [
          expect.objectContaining({
            op: "rewrite_range",
            from: "2026-10-26",
            to: "2026-11-08",
          }),
        ],
      }),
    );
  });

  it("reports the back-to-back days, peak week and longest run it detected", async () => {
    const long = (date: string, minutes: number) => ({
      ...easy(date, minutes),
      kind: "long" as const,
      title: "Sortie longue",
    });
    const { client } = fakeClient(
      {},
      { data: { id: proposalId, status: "ready" }, error: null },
    );
    const outcome = await runCustomTool(
      contextWith(client),
      "rewrite_plan_range",
      {
        ...rewrite,
        weeks: [
          {
            ...rewrite.weeks[0],
            sessions: [
              easy("2026-10-27", 45),
              long("2026-10-31", 150),
              long("2026-11-01", 100),
            ],
          },
          rewrite.weeks[1],
        ],
        backToBackDays: ["2026-10-31"],
      },
    );
    expect(outcome).toMatchObject({
      ok: true,
      content: {
        structure: {
          backToBackDays: [
            {
              firstDay: "2026-10-31",
              secondDay: "2026-11-01",
              firstMinutes: 150,
              secondMinutes: 100,
            },
          ],
          peakWeek: { weekStart: "2026-10-26", minutes: 295 },
          longestRun: { date: "2026-10-31", minutes: 150 },
        },
      },
    });
  });

  it("rejects a race outside the range", async () => {
    const outcome = await runCustomTool(
      contextWith(fakeClient({}).client),
      "rewrite_plan_range",
      { ...rewrite, raceId: "22222222-2222-4222-8222-222222222222" },
    );
    expect(outcome.content).toMatchObject({
      code: "validation_failed",
      details: { reason: "race_outside_range" },
    });
  });

  it("refuses a range that rewrites a session already done", async () => {
    sources.readSessionMatches.mockResolvedValue([
      { sessionKey: "s-2026-10-20-1", status: "confirmed" },
    ]);
    const frozen = await runCustomTool(
      contextWith(fakeClient({}).client),
      "rewrite_plan_range",
      {
        ...rewrite,
        from: "2026-10-19",
        weeks: [
          {
            weekStart: "2026-10-19",
            phase: "build",
            notes: null,
            sessions: [],
          },
          ...rewrite.weeks,
        ],
      },
    );
    expect(frozen.content).toMatchObject({
      code: "validation_failed",
      details: {
        errors: [expect.objectContaining({ code: "frozen_session" })],
      },
    });
  });
});

describe("submit_plan", () => {
  it("returns invalid_plan with the format issues", async () => {
    const outcome = await runCustomTool(contextWith({}), "submit_plan", {
      plan: { title: "Plan" },
    });
    expect(outcome.content).toMatchObject({
      code: "invalid_plan",
      message: toolErrorMessages.invalid_plan,
      details: expect.arrayContaining([
        expect.objectContaining({ path: "summary" }),
      ]),
    });
  });
});

describe("read_health_reports", () => {
  it("returns the check-ins of the window without unreported values", async () => {
    const { calls, client } = fakeClient({
      athlete_wellness_checkins: {
        data: checkinFixture.slice(0, 3),
        error: null,
      },
    });
    const outcome = await runCustomTool(
      contextWith(client),
      "read_health_reports",
      {
        days: 3,
      },
    );
    expect(outcome.ok).toBe(true);
    expect((outcome.content as { checkins: unknown[] }).checkins[2]).toEqual({
      date: "2026-10-12",
      legs: "fresh",
      sleepFeel: "poor",
      stress: "low",
    });
    expect(calls[0].steps).toContainEqual([
      "gte",
      "checkin_date",
      "2026-10-13",
    ]);
    expect(calls.every(scopedToAthlete)).toBe(true);
  });
});

const conditionId = "f0000000-0000-4000-8000-00000000000f";
const conditionRow = {
  id: conditionId,
  kind: "pain",
  body_area: "shin",
  severity: 5,
  started_on: "2026-10-15",
  status: "active",
  resolved_on: null,
  worsening: false,
  systemic_symptoms: false,
  red_flag: false,
  note: null,
};

describe("condition reports", () => {
  it("returns open condition reports with the health reports", async () => {
    const { calls, client } = fakeClient({
      athlete_condition_reports: { data: [conditionRow], error: null },
    });
    const outcome = await runCustomTool(
      contextWith(client),
      "read_health_reports",
      { days: 7 },
    );
    expect(outcome.ok).toBe(true);
    expect((outcome.content as { conditions: unknown[] }).conditions).toEqual([
      {
        id: conditionId,
        kind: "pain",
        bodyArea: "shin",
        severity: 5,
        startedOn: "2026-10-15",
        status: "active",
        worsening: false,
        systemicSymptoms: false,
        redFlag: false,
      },
    ]);
    expect(
      calls.find((call) => call.table === "athlete_condition_reports")!.steps,
    ).toContainEqual(["or", "status.neq.resolved,resolved_on.gte.2026-10-09"]);
    expect(calls.every(scopedToAthlete)).toBe(true);
  });

  it("records a report the athlete confirmed, for the athlete only", async () => {
    const { calls, client } = fakeClient({
      athlete_condition_reports: { data: [conditionRow], error: null },
    });
    const outcome = await runCustomTool(
      contextWith(client),
      "record_condition_report",
      {
        kind: "pain",
        bodyArea: "shin",
        severity: 5,
        startedOn: "2026-10-15",
        status: "active",
        worsening: false,
        systemicSymptoms: false,
        redFlag: false,
      },
    );
    expect(outcome).toMatchObject({ ok: true, content: { id: conditionId } });
    expect(calls[0].steps[0]).toEqual([
      "insert",
      expect.objectContaining({
        user_id: athlete,
        severity: 5,
        started_on: "2026-10-15",
        source: "coach_confirmed",
      }),
    ]);
  });

  it("refuses a severity outside 0 to 10 or a start in the future", async () => {
    const { calls, client } = fakeClient({});
    const report = {
      kind: "pain",
      severity: 11,
      status: "active",
      worsening: false,
      systemicSymptoms: false,
      redFlag: false,
    };
    expect(
      (
        await runCustomTool(
          contextWith(client),
          "record_condition_report",
          report,
        )
      ).content,
    ).toMatchObject({ code: "invalid_input" });
    expect(
      (
        await runCustomTool(contextWith(client), "record_condition_report", {
          ...report,
          severity: 4,
          startedOn: "2026-10-17",
        })
      ).content,
    ).toMatchObject({ code: "invalid_input" });
    expect(calls).toEqual([]);
  });

  it("resolves a report today in the athlete's time zone", async () => {
    const { calls, client } = fakeClient({
      athlete_condition_reports: {
        data: [
          { ...conditionRow, status: "resolved", resolved_on: "2026-10-16" },
        ],
        error: null,
      },
    });
    const outcome = await runCustomTool(
      contextWith(client),
      "update_condition_report",
      { id: conditionId, status: "resolved" },
    );
    expect(outcome).toMatchObject({
      ok: true,
      content: { status: "resolved", resolvedOn: "2026-10-16" },
    });
    expect(calls[0].steps[0]).toEqual([
      "update",
      { status: "resolved", resolved_on: "2026-10-16" },
    ]);
    expect(calls[0].steps).toContainEqual(["eq", "id", conditionId]);
    expect(scopedToAthlete(calls[0])).toBe(true);
  });

  it("answers not_found for another athlete's report and needs a change", async () => {
    const { client } = fakeClient({
      athlete_condition_reports: { data: [], error: null },
    });
    expect(
      (
        await runCustomTool(contextWith(client), "update_condition_report", {
          id: conditionId,
          severity: 2,
        })
      ).content,
    ).toMatchObject({ code: "not_found" });
    expect(
      (
        await runCustomTool(contextWith(client), "update_condition_report", {
          id: conditionId,
        })
      ).content,
    ).toMatchObject({ code: "invalid_input" });
  });
});

describe("read_athlete_context", () => {
  const packetBeforeBytes = 7_212;

  function packet(facts: Fact[] = []) {
    return buildAthleteContext({
      facts,
      today: fixtureToday,
      planning: planningInputFixture(),
      profile: profileFixture(),
      stored: storedPlan(),
      checkins: checkinFixture.map((row) => ({
        date: row.checkin_date,
        legs: row.legs,
        ...(row.soreness ? { soreness: row.soreness } : {}),
        stress: row.stress,
      })),
      predictionRows: predictionFixture,
    });
  }

  it("carries what Stride keeps, with its status and date, and omits the key when there is nothing", () => {
    expect(packet()).not.toHaveProperty("knownFacts");
    const known = packet([
      {
        id: "f1",
        category: "body",
        text: "Tendon d’Achille gauche sensible",
        startsOn: null,
        endsOn: null,
        origin: "observed",
        basis: "6 semaines de données",
        confirmedAt: null,
        createdAt: "2026-09-28T08:00:00Z",
        updatedAt: "2026-09-28T08:00:00Z",
      },
    ]).knownFacts;
    expect(known).toEqual([
      {
        category: "body",
        text: "Tendon d’Achille gauche sensible",
        status: "observed",
        saidOn: "2026-09-28",
      },
    ]);
  });

  it("stays under the packet budget recorded against the previous packet", () => {
    const bytes = Buffer.byteLength(JSON.stringify(packet()));
    expect(bytes).toBeLessThan(contextPacketBudgetBytes);
    expect(bytes).toBeLessThan(packetBeforeBytes / 2);
  });

  it("omits absent and past values and tags Garmin values with source and date", () => {
    const context = packet();
    expect(JSON.stringify(context)).not.toContain("null");
    expect(context.races?.map((race) => race.name)).toEqual([
      "Marathon de Lyon",
      "Semi de Paris",
    ]);
    expect(context.races?.[1]).not.toHaveProperty("targetSeconds");
    expect(context.availability.unavailable).toEqual([
      {
        from: "2026-12-20",
        to: "2026-12-27",
        kind: "travel",
        reason: "Vacances",
      },
    ]);
    expect(context.garmin).toEqual({
      vo2Max: { value: 56, source: "garmin", asOf: "2026-10-12" },
      lactateThreshold: {
        speedMps: 3.8,
        heartRateBpm: 171,
        source: "garmin",
        asOf: "2026-10-01",
      },
      racePredictions: {
        "10k": { seconds: 2_610, source: "garmin", asOf: "2026-10-12" },
        half_marathon: { seconds: 5_790, source: "garmin", asOf: "2026-10-12" },
        marathon: { seconds: 12_300, source: "garmin", asOf: "2026-10-12" },
      },
    });
    expect(context.checkins).toHaveLength(7);
    expect(context.history.weeks).toHaveLength(8);
  });

  it("gives the validator's reference volume and flags a post-race held window", () => {
    const planning = planningInputFixture();
    const weekly = [...Array(12).fill(262), 230, 180, 120, 122];
    const context = buildAthleteContext({
      today: fixtureToday,
      planning: {
        ...planning,
        races: [
          { ...planning.races[0], distanceKm: 80, kind: "trail" },
          {
            ...planning.races[2],
            date: "2026-10-03",
            distanceKm: 10,
            kind: "road",
          },
        ],
        activities: weekly.map((minutes, index) => ({
          day: addDays("2026-06-22", 7 * index),
          type: "running",
          distance: minutes * 200,
          duration: minutes * 60,
          gain: 0,
        })),
      },
      profile: profileFixture(),
      stored: null,
      checkins: [],
      predictionRows: [],
    });
    expect(context.history.heldWeekly.minutes).toBe(163);
    expect(context.history.provenWeeklyMinutes).toBe(262);
    expect(context.history.referenceWeeklyMinutes).toBe(236);
    expect(context.history.heldDip).toEqual(["race"]);
  });

  it("omits Garmin, races and the plan header when there are none", () => {
    const planning = planningInputFixture();
    const context = buildAthleteContext({
      today: fixtureToday,
      planning: {
        ...planning,
        races: [],
        targets: {
          ...planning.targets,
          vo2Max: null,
          garminLactateThreshold: null,
        },
      },
      profile: { ...profileFixture(), weight_kg: null, sex: null },
      stored: null,
      checkins: [],
      predictionRows: [],
    });
    expect(context).not.toHaveProperty("garmin");
    expect(context).not.toHaveProperty("races");
    expect(context).not.toHaveProperty("activePlan");
    expect(context).not.toHaveProperty("checkins");
    expect(context.athlete).not.toHaveProperty("weightKg");
    expect(context.athlete).not.toHaveProperty("sex");
  });

  it("omits a non-positive age or race distance instead of failing", () => {
    const planning = planningInputFixture();
    const context = buildAthleteContext({
      today: fixtureToday,
      planning: {
        ...planning,
        races: [{ ...planning.races[0], distanceKm: 0 }],
      },
      profile: { ...profileFixture(), birth_date: fixtureToday },
      stored: null,
      checkins: [],
      predictionRows: [],
    });
    expect(context.athlete).not.toHaveProperty("age");
    expect(context.races?.[0]).not.toHaveProperty("distanceKm");
    expect(athleteContextSchema.safeParse(context).success).toBe(true);
  });

  it("passes its output schema through the registry", async () => {
    const { calls, client } = fakeClient({
      athlete_wellness_checkins: {
        data: checkinFixture.slice(0, 7),
        error: null,
      },
      provider_observations: { data: predictionFixture, error: null },
    });
    const outcome = await runCustomTool(
      contextWith(client),
      "read_athlete_context",
      {},
    );
    expect(outcome.ok).toBe(true);
    expect(calls.every(scopedToAthlete)).toBe(true);
  });
});
