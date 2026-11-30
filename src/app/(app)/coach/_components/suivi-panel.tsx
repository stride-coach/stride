import { cn } from "@/lib/utils";
import {
  staffReadRows,
  staffStatuses,
  type ThreadStatus,
} from "@/features/coach/conversations";
import type { ThreadItem } from "@/features/coach/items";
import { StaffAvatar } from "@/features/coach/components/staff-avatar";
import { staff } from "@/features/coach/staff";

const panelSection =
  "flex flex-col gap-2 border-b border-border py-4 first:pt-0 last:border-b-0";
const panelHeading = "text-label font-medium text-muted-foreground";

export function SuiviPanel({
  items,
  status,
  timeZone,
}: {
  items: readonly ThreadItem[];
  status: ThreadStatus;
  timeZone: string;
}) {
  const rows = staffStatuses({ items, status, timeZone });
  const reads = staffReadRows(items, timeZone);
  return (
    <div className="flex flex-col">
      <section
        aria-labelledby="suivi-staff"
        className={cn(panelSection, "pb-2")}
      >
        <h2 id="suivi-staff" className={panelHeading}>
          Ton staff
        </h2>
        <ul className="flex flex-col">
          {rows.map((row) => (
            <li
              key={row.agent}
              className={cn(
                "flex min-h-11 items-center gap-2.5 border-t border-border",
                row.idle && "opacity-55",
              )}
            >
              <StaffAvatar
                agent={row.agent}
                size={28}
                state={
                  row.agent === "coach" && status === "working"
                    ? "think"
                    : "idle"
                }
                decorative
              />
              <span className="flex min-w-0 flex-col">
                <span className="font-medium">{staff[row.agent].name}</span>
                <span className="text-label text-muted-foreground">
                  {row.label}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="suivi-reads" className={panelSection}>
        <h2 id="suivi-reads" className={panelHeading}>
          Ce que le staff a lu
        </h2>
        {reads.length > 0 ? (
          <dl className="flex flex-col">
            {reads.map((read) => (
              <div
                key={read.key}
                className="grid min-h-7.5 grid-cols-[4.875rem_minmax(0,1fr)_auto] items-center gap-2.5"
              >
                <dt className="text-muted-foreground">{read.label}</dt>
                <dd className="truncate font-medium">{read.value ?? "Lu"}</dd>
                <dd className="text-label text-muted-foreground tabular-nums">
                  {read.at}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-label text-muted-foreground">
            Rien pour l’instant. Ici s’affichera ce que le staff a consulté pour
            te répondre.
          </p>
        )}
      </section>
      <p className={cn(panelSection, "text-label text-muted-foreground")}>
        Le staff lit tes données Garmin et ton ressenti. Il propose, tu décides.
        Il ne pose pas de diagnostic.
      </p>
    </div>
  );
}
