import {
  CURRENCY,
  type DashboardMetrics,
  type MonthlySpendItem,
  type UpcomingRenewal,
} from "@/types";

export const dashboardMetrics: DashboardMetrics = {
  monthlySpend: 84.97,
  activeSubscriptions: 8,
  pausedSubscriptions: 1,
  upcomingRenewals: 3,
};

export const monthlySpend: MonthlySpendItem[] = [
  { month: "Mar", amount: 74 },
  { month: "Apr", amount: 79 },
  { month: "May", amount: 81 },
  { month: "Jun", amount: 85 },
  { month: "Jul", amount: 83 },
  { month: "Aug", amount: 84.97 },
];

export const upcomingRenewals: UpcomingRenewal[] = [
  {
    id: "spotify",
    name: "Spotify",
    renewalDate: "2026-08-10",
    amount: 5.99,
    currency: CURRENCY.USD,
  },
  {
    id: "github",
    name: "GitHub",
    renewalDate: "2026-08-14",
    amount: 10,
    currency: CURRENCY.USD,
  },
  {
    id: "notion",
    name: "Notion",
    renewalDate: "2026-08-18",
    amount: 12,
    currency: CURRENCY.USD,
  },
];
