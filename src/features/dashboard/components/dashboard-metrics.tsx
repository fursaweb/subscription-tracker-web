import {
  CalendarClock,
  CirclePause,
  CreditCard,
  WalletCards,
} from "lucide-react";

import { MetricCard } from "@/components/common";
import { CURRENCY, type DashboardMetrics } from "@/types";
import { formatCurrency } from "@/lib/formatters";

type DashboardMetricsProps = {
  metrics: DashboardMetrics;
};

export function DashboardMetrics({ metrics }: DashboardMetricsProps) {
  return (
    <section
      aria-label="Subscription metrics"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      <MetricCard
        title="Monthly spend"
        value={formatCurrency(metrics.monthlySpend, CURRENCY.USD)}
        icon={WalletCards}
        tone="violet"
        trend={{
          value: "8% lower",
          sentiment: "positive",
        }}
        description="than last month"
      />

      <MetricCard
        title="Active subscriptions"
        value={String(metrics.activeSubscriptions)}
        icon={CreditCard}
        tone="blue"
        description="Currently included in tracking"
      />

      <MetricCard
        title="Upcoming renewals"
        value={String(metrics.upcomingRenewals)}
        icon={CalendarClock}
        tone="orange"
        description="Within the next seven days"
      />

      <MetricCard
        title="Paused subscriptions"
        value={String(metrics.pausedSubscriptions)}
        icon={CirclePause}
        tone="green"
        description="Excluded from monthly spend"
      />
    </section>
  );
}
