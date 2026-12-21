import type { components } from "../api/schema";

/** Shared presentation vocabulary; importing labels never imports a client. */
export const TIER_LABELS = {
  routine: "Routine",
  expedited_72h: "Expedited (72 hours)",
  priority_24h: "Priority (24 hours)",
  stat_business_day: "STAT (same business day)",
} as const satisfies Record<components["schemas"]["WorklistPriority"], string>;
