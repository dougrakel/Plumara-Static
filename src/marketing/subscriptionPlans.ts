/** Public software pricing confirmed by the site owner, separate from clinical fees. */
export const PUBLIC_SUBSCRIPTION_PLANS = [
  { monthlyRate: 150, caseLimit: 25 },
  { monthlyRate: 250, caseLimit: 50 },
  { monthlyRate: 350, caseLimit: 75 },
  { monthlyRate: 450, caseLimit: 100 },
] as const;

export const PUBLIC_SUBSCRIPTION_SUMMARY =
  `Monthly plans are ` + PUBLIC_SUBSCRIPTION_PLANS
    .map(plan => `$${String(plan.monthlyRate)} per month for up to ${String(plan.caseLimit)} cases per month`)
    .join(", or ") + `. Subscriptions are paid in advance. Upgrade for a larger case allowance; there are no per-case overage charges.`;
