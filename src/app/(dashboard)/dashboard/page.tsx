import { Plus } from "lucide-react";

import { PageHeader } from "@/components/common";
import { Button } from "@/components/ui/button";
import { dashboardMetrics, monthlySpend, upcomingRenewals } from "@/data";
import {
  DashboardMetrics,
  MonthlySpendingChart,
  UpcomingRenewals,
} from "@/features/dashboard";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Track your subscriptions, renewals, and recurring expenses."
        actions={
          <Button>
            <Plus />
            Add subscription
          </Button>
        }
      />

      <DashboardMetrics metrics={dashboardMetrics} />

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,1fr)]">
        <MonthlySpendingChart items={monthlySpend} />

        <UpcomingRenewals items={upcomingRenewals} />
      </div>
    </div>
  );
}
