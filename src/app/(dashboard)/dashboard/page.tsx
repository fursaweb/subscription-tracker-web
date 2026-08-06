import {
  CalendarClock,
  CirclePause,
  CreditCard,
  Plus,
  WalletCards,
} from "lucide-react";

import {
  ContentCard,
  EmptyState,
  MetricCard,
  PageHeader,
} from "@/components/common";
import { Button } from "@/components/ui/button";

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

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Monthly spend"
          value="$84.97"
          icon={WalletCards}
          trend={{
            value: "8% lower",
            sentiment: "positive",
          }}
          description="than last month"
        />

        <MetricCard
          title="Active subscriptions"
          value="8"
          icon={CreditCard}
          description="Across three currencies"
        />

        <MetricCard
          title="Upcoming renewals"
          value="3"
          icon={CalendarClock}
          description="Within the next seven days"
        />

        <MetricCard
          title="Paused subscriptions"
          value="1"
          icon={CirclePause}
          description="Not included in monthly spend"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,1fr)]">
        <ContentCard
          title="Monthly spending"
          description="Your recurring expenses over the last six months."
        >
          <EmptyState
            icon={WalletCards}
            title="Spending chart is coming next"
            description="This area will display monthly spending based on mock subscription data."
          />
        </ContentCard>

        <ContentCard
          title="Upcoming renewals"
          description="Payments due within the next seven days."
        >
          <EmptyState
            icon={CalendarClock}
            title="No renewals to display"
            description="Upcoming subscription renewals will appear here."
          />
        </ContentCard>
      </div>
    </div>
  );
}
