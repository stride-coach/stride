import { describe, expect, it } from "vitest";
import {
  staffReadRows,
  staffRepliedAt,
  staffStatuses,
} from "../../src/features/coach/conversations";
import type { ThreadItem } from "../../src/features/coach/items";
import { topicClosingSentence } from "../../src/features/coach/topics";

const items: ThreadItem[] = [
  { kind: "coach", at: "2026-11-16T13:11:00Z", text: "Bonjour" },
  {
    kind: "staff_message",
    at: "2026-11-16T13:03:00Z",
    thread: "t1",
    agent: "director",
    text: "Jouable",
  },
  {
    kind: "read",
    at: "2026-11-16T13:02:00Z",
    thread: "t1",
    agent: "director",
    tool: "plan",
    label: "Plan · 25 semaines",
  },
  {
    kind: "read",
    at: "2026-11-16T13:02:30Z",
    thread: "t1",
    agent: "director",
    tool: "profile",
    label: "Profil et contexte",
  },
];

describe("coach aside details", () => {
  it("derives the last reply of each member", () => {
    expect(staffRepliedAt(items, "coach")).toBe("2026-11-16T13:11:00Z");
    expect(staffRepliedAt(items, "director")).toBe("2026-11-16T13:03:00Z");
    expect(staffRepliedAt(items, "nutritionist")).toBeNull();
  });

  it("says who replies, who thinks and who stays idle while the staff works", () => {
    const working: ThreadItem[] = [
      ...items,
      {
        kind: "athlete",
        at: "2026-11-16T13:20:00Z",
        text: "Et demain ?",
        consult: null,
        attachments: [],
      },
      {
        kind: "consult_request",
        at: "2026-11-16T13:21:00Z",
        thread: "t2",
        agent: "strategist",
        text: "Check Sunday",
      },
      {
        kind: "consult_request",
        at: "2026-11-16T13:21:00Z",
        thread: "t3",
        agent: "medical",
        text: "HRV?",
      },
      {
        kind: "consult_reply",
        at: "2026-11-16T13:22:00Z",
        thread: "t3",
        agent: "medical",
        text: "Fine",
      },
    ];
    expect(
      staffStatuses({
        items: working,
        status: "working",
        timeZone: "Europe/Paris",
      }),
    ).toEqual([
      { agent: "coach", label: "Te répond", idle: false },
      { agent: "medical", label: "A répondu à 14:22", idle: false },
      { agent: "director", label: "A répondu à 14:03", idle: false },
      { agent: "strategist", label: "Réfléchit", idle: false },
      { agent: "nutritionist", label: "En veille", idle: true },
    ]);
  });

  it("keeps the last reply once the turn is over and says ready before the first message", () => {
    expect(
      staffStatuses({ items, status: null, timeZone: "Europe/Paris" }).map(
        (row) => row.label,
      ),
    ).toEqual([
      "A répondu à 14:11",
      "En veille",
      "A répondu à 14:03",
      "En veille",
      "En veille",
    ]);
    expect(
      staffStatuses({ items: [], status: null, timeZone: "Europe/Paris" }),
    ).toEqual(
      expect.arrayContaining([
        { agent: "nutritionist", label: "Prêt", idle: false },
      ]),
    );
  });

  it("splits reads into label, value and time", () => {
    expect(staffReadRows(items, "Europe/Paris")).toEqual([
      {
        key: "Plan · 25 semaines",
        label: "Plan",
        value: "25 semaines",
        at: "14:02",
      },
      {
        key: "Profil et contexte",
        label: "Profil et contexte",
        value: null,
        at: "14:02",
      },
    ]);
  });

  it("words the closing sentence", () => {
    expect(topicClosingSentence("Ma nutrition")).toBe(
      "Je clos le sujet sur « Ma nutrition » : voici ce qu’on en retient.",
    );
  });
});
