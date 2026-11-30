"use client";

import { Chip } from "@/components/stride/chip";
import { AppHeader } from "@/features/app-shell/components/app-header";
import { StaffAvatar } from "@/features/coach/components/staff-avatar";
import {
  staff as allStaff,
  staffAgents,
  type SpecialistAgent,
  type StaffAgent,
} from "@/features/coach/staff";
import {
  conversationsLabel,
  opinionsLabel,
  teamProfiles,
  teamSteps,
  type StaffUsage,
} from "@/features/coach/team";
import { CoachHeaderNav, CoachTabs } from "./coach-tabs";

const specialists = staffAgents.filter(
  (agent): agent is SpecialistAgent => agent !== "coach",
);

function usageOf(agent: StaffAgent, usage: StaffUsage) {
  return agent === "coach"
    ? `${usage.conversations} ${conversationsLabel(usage.conversations)}`
    : `${usage.opinions[agent]} ${opinionsLabel}`;
}

function RoleCard({ agent, usage }: { agent: StaffAgent; usage: StaffUsage }) {
  const member = allStaff[agent];
  const profile = teamProfiles[agent];
  const id = `team-${agent}`;
  return (
    <article
      aria-labelledby={id}
      className="flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-card px-4.5 py-4"
    >
      <div className="flex items-center gap-3">
        <StaffAvatar agent={agent} size={40} decorative />
        <div className="flex shrink-0 flex-col">
          <h2 id={id} className="text-title font-semibold">
            {member.name}
          </h2>
          <span className="text-label whitespace-nowrap text-muted-foreground">
            Membre du staff · IA
          </span>
        </div>
        <span className="ml-auto min-w-0 text-right text-label text-muted-foreground tabular-nums">
          {usageOf(agent, usage)}
        </span>
      </div>
      <p className="text-secondary-foreground">{profile.summary}</p>
      <div className="flex flex-col gap-1">
        <h3 className="text-label font-medium text-muted-foreground">
          Consulté quand
        </h3>
        <ul className="flex flex-col">
          {profile.consultedWhen.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true" className="text-muted-foreground">
                ·
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-border pt-2.5">
        <span className="text-label text-muted-foreground">Regarde</span>
        <ul aria-label="Données consultées" className="contents">
          {profile.reads.map((item) => (
            <li key={item}>
              <Chip>{item}</Chip>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

const panelSection =
  "flex flex-col gap-2 border-b border-border py-3.5 last:border-b-0";
const panelHeading = "text-label font-medium text-muted-foreground";

function TeamPanel({ usage }: { usage: StaffUsage }) {
  const opinions = specialists.reduce(
    (sum, agent) => sum + usage.opinions[agent],
    0,
  );
  return (
    <aside
      aria-label="Comment le staff travaille"
      className="flex flex-col px-4 max-md:hidden md:px-4.5 xl:w-panel xl:shrink-0 xl:self-stretch xl:border-l xl:border-border"
    >
      <section aria-labelledby="team-how" className={panelSection}>
        <h2 id="team-how" className={panelHeading}>
          Comment ils travaillent
        </h2>
        <ol className="flex flex-col">
          {teamSteps.map((step, index) => (
            <li
              key={step}
              className="grid grid-cols-[18px_minmax(0,1fr)] gap-2 border-t border-border py-2"
            >
              <span className="text-muted-foreground tabular-nums">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="team-month" className={panelSection}>
        <h2 id="team-month" className={panelHeading}>
          Ce mois-ci
        </h2>
        <dl className="flex flex-col">
          <div className="flex items-baseline justify-between gap-3 border-b border-border py-2">
            <dt className="text-secondary-foreground">Conversations</dt>
            <dd className="font-semibold tabular-nums">
              {usage.conversations}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3 py-2">
            <dt className="text-secondary-foreground">Avis des spécialistes</dt>
            <dd className="font-semibold tabular-nums">{opinions}</dd>
          </div>
        </dl>
      </section>
      <section className={panelSection}>
        <p className="text-label text-muted-foreground">
          Le staff lit tes données Garmin et ton ressenti. Il propose, tu
          décides. Il ne pose pas de diagnostic.
        </p>
      </section>
    </aside>
  );
}

export function TeamScreen({ usage }: { usage: StaffUsage }) {
  return (
    <>
      <AppHeader
        title="Coach"
        back={{ href: "/coach", label: "Retour au fil principal" }}
        breadcrumb={<CoachHeaderNav />}
      />
      <CoachTabs className="border-b border-border px-4 py-2.5" />
      <div className="min-h-0 flex-1 [scrollbar-gutter:stable] overflow-y-auto overscroll-contain">
        <main className="flex w-full flex-col pb-tab-bar-reserve md:pb-6 xl:flex-row xl:items-start">
          <div className="flex min-w-0 flex-1 flex-col gap-4 px-3 pt-4 pb-5.5 md:px-5 md:pt-5 md:pb-6.5">
            <div className="flex flex-col gap-1.5">
              <h1 className="max-w-160 text-verdict font-semibold text-balance">
                Cinq rôles, une seule conversation
              </h1>
              <p className="max-w-170 text-body-lg text-secondary-foreground">
                Tu écris toujours au même endroit. Le Coach te répond et fait
                intervenir le spécialiste concerné quand ta question le demande.
                Ce sont des rôles tenus par une IA, pas des personnes.
              </p>
            </div>
            <div className="grid gap-3.5 lg:grid-cols-2">
              {staffAgents.map((agent) => (
                <RoleCard key={agent} agent={agent} usage={usage} />
              ))}
            </div>
          </div>
          <TeamPanel usage={usage} />
        </main>
      </div>
    </>
  );
}
