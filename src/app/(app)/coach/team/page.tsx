import type { Metadata } from "next";
import { requireAthlete } from "@/server/app/session";
import { loadStaffUsage } from "@/server/coaching/staff";
import { TeamScreen } from "../_components/team-screen";

export const metadata: Metadata = { title: "Le staff · Coach" };

export default async function CoachTeamPage() {
  const context = await requireAthlete();
  const usage = await loadStaffUsage(context, new Date());
  return <TeamScreen usage={usage} />;
}
