import { zonedEpoch } from "@/features/races/sun";
import type { SpecialistAgent, StaffAgent } from "./staff";

export type TeamProfile = {
  summary: string;
  consultedWhen: readonly string[];
  reads: readonly string[];
};

export const teamProfiles: Record<StaffAgent, TeamProfile> = {
  coach: {
    summary:
      "Ton entraînement au quotidien : la séance du jour, la semaine, les ajustements. C’est lui qui te répond en premier et qui passe la main.",
    consultedWhen: [
      "Tu as une question sur ta séance ou ta semaine",
      "Tu demandes à déplacer ou changer une séance",
      "Une séance ne s’est pas passée comme prévu",
    ],
    reads: ["Plan", "Activités", "Charge", "Ressenti"],
  },
  medical: {
    summary:
      "Ta récupération et les signaux de ton corps : sommeil, VFC, FC au repos, douleurs que tu signales. Il ne pose pas de diagnostic.",
    consultedWhen: [
      "Un signal sort de ta plage",
      "Tu signales une douleur",
      "Le risque de blessure monte",
    ],
    reads: ["Sommeil", "VFC", "FC repos", "Charge"],
  },
  director: {
    summary:
      "Ta saison dans son ensemble : le rôle de chaque course, l’espacement entre elles et ce qui est réaliste sur l’année.",
    consultedWhen: [
      "Tu ajoutes, retires ou changes une course",
      "Un objectif semble hors de portée",
      "Deux courses se rapprochent trop",
    ],
    reads: ["Courses", "Plan", "Charge"],
  },
  strategist: {
    summary:
      "Le parcours, ton objectif sur ce parcours et ta gestion de course : allures, montées, nuit et ravitaillements.",
    consultedWhen: [
      "Tu parles d’une course précise",
      "Tu joins le GPX d’une course",
      "La course approche à moins de huit semaines",
    ],
    reads: ["Parcours", "Météo", "Allures", "Courses passées"],
  },
  nutritionist: {
    summary:
      "Ce que tu manges autour de tes séances et en course : glucides, hydratation, tests de ravitaillement.",
    consultedWhen: [
      "Une sortie de plus de 1h30 est prévue",
      "Tu prépares une course",
      "Quelque chose n’est pas passé",
    ],
    reads: ["Séances", "Poids", "Tests de ravitaillement"],
  },
};

export const teamSteps = [
  "Le Coach lit ton message.",
  "Il fait intervenir deux spécialistes au plus.",
  "Un spécialiste peut te poser une question avant de conclure.",
  "Toute modification du plan passe par une proposition.",
] as const;

export type StaffUsage = {
  conversations: number;
  opinions: Record<SpecialistAgent, number>;
};

export function monthStart(now: Date, timeZone: string) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone }).format(now);
  return new Date(zonedEpoch(`${today.slice(0, 8)}01`, 0, timeZone));
}

export function conversationsLabel(count: number) {
  return count === 1 ? "conversation ce mois" : "conversations ce mois";
}

export const opinionsLabel = "avis ce mois";
