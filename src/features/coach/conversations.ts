import type { ThreadItem } from "./items";
import { staffAgents, type StaffAgent } from "./staff";
import { proposalCardStatus } from "./thread";

export const turnStaleMs = 15 * 60 * 1000;

export type SessionState =
  | "running"
  | "idle"
  | "awaiting_athlete"
  | "budget_reached"
  | "timed_out"
  | "failed"
  | "terminated";

export type ThreadStatus =
  "working" | "question" | "proposal" | "applied" | "closed" | null;

export const closedStates: readonly SessionState[] = [
  "budget_reached",
  "terminated",
];

export function threadStatus(input: {
  state: SessionState;
  lastTurnAt: string | null;
  now: Date;
  proposalStatuses: readonly string[];
}): ThreadStatus {
  if (
    input.state === "running" &&
    input.lastTurnAt !== null &&
    input.now.getTime() - Date.parse(input.lastTurnAt) < turnStaleMs
  )
    return "working";
  if (input.state === "awaiting_athlete") return "question";
  const cards = input.proposalStatuses.map((status) =>
    proposalCardStatus(status),
  );
  if (cards.includes("pending")) return "proposal";
  if (closedStates.includes(input.state)) return "closed";
  if (cards.includes("applied")) return "applied";
  return null;
}

export function staffMessages(items: readonly ThreadItem[]) {
  const spoke = new Set<string>();
  const shown: ThreadItem[] = [];
  for (const item of items) {
    if (item.kind === "consult_request") spoke.delete(item.thread);
    if (item.kind === "staff_message") {
      spoke.add(item.thread);
      shown.push(item);
    }
    if (item.kind === "consult_reply" && !spoke.has(item.thread))
      shown.push(item);
  }
  return new Set(shown);
}

export function threadParticipants(items: readonly ThreadItem[]) {
  const agents: StaffAgent[] = ["coach"];
  for (const item of items) {
    const agent =
      item.kind === "consult_request" ||
      item.kind === "consult_reply" ||
      item.kind === "staff_message" ||
      item.kind === "read"
        ? item.agent
        : item.kind === "question"
          ? item.askedFor
          : null;
    if (agent && !agents.includes(agent)) agents.push(agent);
  }
  return agents;
}

export function isUnread(lastActivityAt: string, readAt: string | null) {
  return readAt === null || Date.parse(lastActivityAt) > Date.parse(readAt);
}

const timeFormat = (timeZone: string) =>
  new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  });

function dayKey(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone,
  }).format(date);
}

function daysBetween(from: Date, to: Date, timeZone: string) {
  return Math.round(
    (Date.parse(dayKey(to, timeZone)) - Date.parse(dayKey(from, timeZone))) /
      86_400_000,
  );
}

export function timeLabel(iso: string, timeZone: string) {
  return timeFormat(timeZone).format(new Date(iso));
}

export function listDateLabel(iso: string, now: Date, timeZone: string) {
  const date = new Date(iso);
  const days = daysBetween(date, now, timeZone);
  if (days <= 0) return timeLabel(iso, timeZone);
  if (days === 1) return "Hier";
  if (days < 7)
    return new Intl.DateTimeFormat("fr-FR", {
      weekday: "short",
      timeZone,
    }).format(date);
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone,
  }).format(date);
}

export function dayLabel(iso: string, now: Date, timeZone: string) {
  const date = new Date(iso);
  const days = daysBetween(date, now, timeZone);
  const text = new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    ...(days > 300 ? { year: "numeric" as const } : {}),
    timeZone,
  }).format(date);
  if (days <= 0) return `Aujourd’hui · ${text}`;
  if (days === 1) return `Hier · ${text}`;
  return text;
}

export function sameDay(first: string, second: string, timeZone: string) {
  return (
    dayKey(new Date(first), timeZone) === dayKey(new Date(second), timeZone)
  );
}

export function staffRepliedAt(
  items: readonly ThreadItem[],
  agent: StaffAgent,
): string | null {
  let latest: string | null = null;
  for (const item of items) {
    const speaker =
      item.kind === "coach"
        ? "coach"
        : item.kind === "consult_reply" ||
            item.kind === "staff_message" ||
            item.kind === "blocks" ||
            (item.kind === "proposal" && item.agent)
          ? item.agent
          : item.kind === "question"
            ? item.askedFor
            : null;
    if (speaker === agent && (latest === null || item.at > latest))
      latest = item.at;
  }
  return latest;
}

export function messagesLabel(count: number) {
  if (count === 0) return "";
  return count === 1 ? "1 message" : `${count} messages`;
}

export type StaffStatus = {
  agent: StaffAgent;
  label: string;
  idle: boolean;
};

function openConsults(items: readonly ThreadItem[]) {
  const open = new Map<string, StaffAgent>();
  for (const item of items) {
    if (item.kind === "athlete" || item.kind === "answer") open.clear();
    if (item.kind === "consult_request") open.set(item.thread, item.agent);
    if (
      item.kind === "consult_reply" ||
      item.kind === "staff_message" ||
      item.kind === "consult_end"
    )
      open.delete(item.thread);
  }
  return new Set(open.values());
}

export function staffStatuses({
  items,
  status,
  timeZone,
}: {
  items: readonly ThreadItem[];
  status: ThreadStatus;
  timeZone: string;
}): StaffStatus[] {
  const working = status === "working";
  const fresh = items.length === 0 && !working;
  const thinking = working ? openConsults(items) : new Set<StaffAgent>();
  return staffAgents.map((agent) => {
    if (fresh) return { agent, label: "Prêt", idle: false };
    if (working && agent === "coach")
      return { agent, label: "Te répond", idle: false };
    if (thinking.has(agent)) return { agent, label: "Réfléchit", idle: false };
    const repliedAt = staffRepliedAt(items, agent);
    return repliedAt
      ? {
          agent,
          label: `A répondu à ${timeLabel(repliedAt, timeZone)}`,
          idle: false,
        }
      : { agent, label: "En veille", idle: true };
  });
}

export function staffReads(items: readonly ThreadItem[]) {
  const labels: string[] = [];
  for (const item of items)
    if (item.kind === "read" && !labels.includes(item.label))
      labels.push(item.label);
  return labels;
}

export type StaffReadRow = {
  key: string;
  label: string;
  value: string | null;
  at: string;
};

export function staffReadRows(
  items: readonly ThreadItem[],
  timeZone: string,
): StaffReadRow[] {
  const rows: StaffReadRow[] = [];
  for (const item of items) {
    if (item.kind !== "read" || rows.some((row) => row.key === item.label))
      continue;
    const [label, ...rest] = item.label.split(" · ");
    rows.push({
      key: item.label,
      label,
      value: rest.length > 0 ? rest.join(" · ") : null,
      at: timeLabel(item.at, timeZone),
    });
  }
  return rows;
}
