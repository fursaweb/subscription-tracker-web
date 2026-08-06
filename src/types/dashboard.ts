import type { Currency } from "./subscription";

export interface DashboardMetrics {
  monthlySpend: number;
  activeSubscriptions: number;
  pausedSubscriptions: number;
  upcomingRenewals: number;
}

export interface MonthlySpendItem {
  month: string;
  amount: number;
}

export interface UpcomingRenewal {
  id: string;
  name: string;
  renewalDate: string;
  amount: number;
  currency: Currency;
}
