/** Presentation vocabulary shared by the live workflow and the static tour. */
export const WORKLIST_COLUMNS = [
  ["received", "Received"], ["pending", "Pending"],
  ["completed", "Completed"], ["finalized", "Finalized"],
] as const;

export const REFERRAL_STEPS = ["Patient", "Service", "Clinical question", "Priors and attachments", "Review"] as const;
