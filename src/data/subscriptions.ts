import {
  BILLING_CYCLE,
  CURRENCY,
  SUBSCRIPTION_STATUS,
  type Subscription,
} from "@/types";

export const subscriptions: Subscription[] = [
  {
    id: "sub_spotify",
    name: "Spotify",
    price: 5.99,
    currency: CURRENCY.USD,
    billingCycle: BILLING_CYCLE.MONTHLY,
    nextBillingDate: "2026-08-10",
    status: SUBSCRIPTION_STATUS.ACTIVE,
  },
  {
    id: "sub_github",
    name: "GitHub",
    price: 10,
    currency: CURRENCY.USD,
    billingCycle: BILLING_CYCLE.MONTHLY,
    nextBillingDate: "2026-08-14",
    status: SUBSCRIPTION_STATUS.ACTIVE,
  },
  {
    id: "sub_notion",
    name: "Notion",
    price: 12,
    currency: CURRENCY.USD,
    billingCycle: BILLING_CYCLE.MONTHLY,
    nextBillingDate: "2026-08-18",
    status: SUBSCRIPTION_STATUS.ACTIVE,
  },
  {
    id: "sub_youtube",
    name: "YouTube Premium",
    price: 99,
    currency: CURRENCY.UAH,
    billingCycle: BILLING_CYCLE.MONTHLY,
    nextBillingDate: "2026-08-22",
    status: SUBSCRIPTION_STATUS.PAUSED,
  },
];
