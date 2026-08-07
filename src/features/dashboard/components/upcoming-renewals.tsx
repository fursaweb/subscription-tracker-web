import { CalendarClock } from "lucide-react";

import { ContentCard, EmptyState } from "@/components/common";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatShortDate } from "@/lib/formatters";
import type { UpcomingRenewal } from "@/types";
import { cn } from "@/lib/utils";

type UpcomingRenewalsProps = {
  items: UpcomingRenewal[];
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function UpcomingRenewals({ items }: UpcomingRenewalsProps) {
  const renewalStyles = [
    "bg-emerald-100 text-emerald-700",
    "bg-slate-100 text-slate-900",
    "bg-violet-100 text-violet-700",
  ];

  return (
    <ContentCard
      title="Upcoming renewals"
      description="Payments due within the next seven days."
    >
      {items.length === 0 ? (
        <EmptyState
          icon={CalendarClock}
          title="No upcoming renewals"
          description="You do not have any payments scheduled for the next seven days."
          className="min-h-52 border-0"
        />
      ) : (
        <ul>
          {items.map((item, index) => (
            <li key={item.id}>
              <div className="flex items-center gap-3 py-3 last:pb-0">
                <div
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl text-sm font-semibold",
                    renewalStyles[index % renewalStyles.length],
                  )}
                >
                  {getInitials(item.name)}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.name}</p>

                  <p className="text-xs text-muted-foreground">
                    Renews {formatShortDate(item.renewalDate)}
                  </p>
                </div>

                <p
                  className={cn(
                    "shrink-0 text-sm font-bold tabular-nums",
                    index === 0 && "text-emerald-600",
                    index === 1 && "text-blue-600",
                    index === 2 && "text-violet-600",
                  )}
                >
                  {formatCurrency(item.amount, item.currency)}
                </p>
              </div>

              {index < items.length - 1 ? <Separator /> : null}
            </li>
          ))}
        </ul>
      )}
    </ContentCard>
  );
}
