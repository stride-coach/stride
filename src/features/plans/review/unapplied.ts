import { toast } from "sonner";
import { coachRequestHref } from "@/features/coach/request";
import { reasonText } from "./proposal";

export function updatedVersionHref(title: string | null) {
  const proposal = title ? `Ta proposition « ${title} »` : "Ta proposition";
  return coachRequestHref(
    `${proposal} n’a pas pu être appliquée à mon plan. Peux-tu m’en proposer une version à jour, à partir de mon plan actuel ?`,
  );
}

export function toastUnappliedProposal({
  id,
  reason,
  title,
  navigate,
}: {
  id: string;
  reason: string;
  title: string | null;
  navigate: (href: string) => void;
}) {
  toast.error("Proposition non appliquée : ton plan n’a pas changé.", {
    id,
    description: reasonText(reason),
    duration: 15_000,
    action: {
      label: "Demander une version à jour",
      onClick: () => navigate(updatedVersionHref(title)),
    },
  });
}
