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
        description={
          <>
            Track your{" "}
            <span className="font-medium text-violet-600">subscriptions</span>,{" "}
            <span className="font-medium text-blue-600">renewals</span>, and
            recurring{" "}
            <span className="font-medium text-orange-600">expenses</span>.
          </>
        }
        actions={
          <Button className="bg-violet-600 text-white shadow-sm hover:bg-violet-700">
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
