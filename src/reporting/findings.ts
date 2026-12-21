import type { components } from "../api/schema";

/**
 * The actionable-findings vocabulary the browser renders (4.3b, ADR-0068).
 *
 * Pure, and one place, so the signing choice, the addendum form, the trail and
 * both boards cannot describe the same category differently. Every map is
 * `satisfies Record<…>` over the contract's own literal union: a fifth category,
 * a sixth trail step or a new acknowledgment state regenerated from the API
 * fails this file to compile, which is where a value with no words should fail.
 *
 * The definitions are the ACR actionable-findings categories as ADR-0067
 * settled them — the *communication urgency*, never a clinical severity scale.
 * They are stated in full beside every choice at signing, because a radiologist
 * choosing between `category_1` and `category_2` is choosing between minutes
 * and hours and the words are the whole of the difference.
 */
export type FindingCategory = components["schemas"]["FindingCategoryValue"];
export type AcknowledgementState = components["schemas"]["AcknowledgementState"];
export type TrailStepKind = components["schemas"]["TrailStepKind"];
export type TrailStep = components["schemas"]["ReportTrailStepOut"];
export type ReportFinding = components["schemas"]["ReportFindingOut"];
export type PhoneCallOutcome = components["schemas"]["PhoneCallOutcomeValue"];
export type TrailReasonCode = components["schemas"]["TrailReasonCode"];

export const CATEGORY_LABELS = {
  none: "No actionable finding",
  category_1: "Category 1 — communicate within minutes",
  category_2: "Category 2 — communicate within hours",
  category_3: "Category 3 — communicate within days",
} as const satisfies Record<FindingCategory, string>;

/** What choosing each one states, said at the length it deserves. */
export const CATEGORY_DEFINITIONS = {
  none: "Nothing in this report has to be communicated urgently. The referring practice reads it in the ordinary way.",
  category_1:
    "A finding that threatens life, limb or sight and has to reach the referring clinician within minutes. Plumara pages the practice and asks them to acknowledge it.",
  category_2:
    "A finding that needs the referring clinician's attention within hours. Plumara pages the practice and asks them to acknowledge it.",
  category_3:
    "A finding that needs attention within days. Plumara records the practice's first opening of the report as the receipt; no acknowledgment is asked for.",
} as const satisfies Record<FindingCategory, string>;

/** The urgency, in the words a referring practice reads on its own board. */
export const CATEGORY_URGENCY = {
  none: "No acknowledgment is needed.",
  category_1: "Acknowledge within minutes.",
  category_2: "Acknowledge within hours.",
  category_3: "Opening the report is the receipt.",
} as const satisfies Record<FindingCategory, string>;

/** The order the signing choice offers, safest statement first. */
export const CATEGORIES = ["none", "category_3", "category_2", "category_1"] as const;

export const STATE_LABELS = {
  not_required: "No acknowledgment required",
  awaiting_acknowledgement: "Awaiting the referring practice's acknowledgment",
  acknowledged: "Acknowledged by the referring practice",
  acknowledged_by_phone: "Acknowledged by phone with the referring practice",
  awaiting_delivery: "Awaiting the referring practice's first access",
  delivered: "Opened by the referring practice",
} as const satisfies Record<AcknowledgementState, string>;

export const STEP_LABELS = {
  flagged: "Category set at signing",
  category_changed: "Category changed by addendum",
  notification_queued: "Notification queued",
  notification_sent: "Notification sent",
  notification_cancelled: "Notification cancelled",
  notification_failed: "Notification failed",
  delivery_receipt: "Report opened by the referring practice",
  acknowledged: "Acknowledged",
  escalation_renotified: "Escalated: the practice was notified again",
  escalation_alternate_contact: "Escalated: the practice's alternate contact was notified",
  escalation_phone_call: "Escalated: a phone call was assigned",
  phone_call_recorded: "Phone call recorded",
  phone_reached: "Acknowledged by phone",
} as const satisfies Record<TrailStepKind, string>;

/** `reporting.models.PhoneCallOutcome`, in the words the reader chooses from. */
export const OUTCOME_LABELS = {
  reached: "I reached the practice",
  voicemail: "I left a voicemail",
  unreachable: "I could not reach anybody",
  wrong_contact: "The contact details were wrong",
} as const satisfies Record<PhoneCallOutcome, string>;

/** What choosing each one records, said at the length it deserves. */
export const OUTCOME_DEFINITIONS = {
  reached:
    "Somebody at the practice was told about this finding. Plumara records this as the acknowledgment and stops escalating.",
  voicemail:
    "A message was left. The finding is still unacknowledged, and it stays on the practice's board until somebody there acknowledges it.",
  unreachable:
    "Nobody answered. The finding is still unacknowledged, and it stays on the practice's board.",
  wrong_contact:
    "The number reached somebody else, or nobody at that practice. The finding is still unacknowledged; the referral network's contact details need correcting.",
} as const satisfies Record<PhoneCallOutcome, string>;

/** The order the close form offers, least conclusive first. */
export const OUTCOMES = ["voicemail", "unreachable", "wrong_contact", "reached"] as const;

/**
 * Every `reason_code` the trail can carry, in words (4.4b, ADR-0072).
 *
 * Two closed server vocabularies share this one field —
 * `messaging.NotificationTerminalReason` on a cancelled or failed page, and
 * `reporting.PhoneCallOutcome` on a recorded call — and the trail is read by
 * both parties, so each is rendered as a sentence rather than as the code.
 *
 * Held by `satisfies` over the contract's own union, which is what the 4.3b
 * audit's item 8 asked for: while `reason_code` was a bare `str` these five
 * sentences were equal to the server's vocabulary by reading and by nothing
 * else, and the four phone-call outcomes were rendering as `wrong_contact`. A
 * sixth reason regenerated from the API now fails this file to compile.
 *
 * The empty string is excluded because the renderer branches on it before
 * asking. `reasonSentence` still falls back to the code itself for anything
 * unknown, which ADR-0068 accepts: a client can be older than the server it is
 * talking to, and a value with no sentence is better shown than swallowed.
 */
export const REASON_SENTENCES = {
  preference_disabled: "the recipient had turned this channel off",
  access_revoked: "the recipient's access to this practice had ended",
  recipient_inactive: "the recipient's account was no longer active",
  address_unavailable: "no address could be resolved for the recipient",
  provider_failure: "the mail provider refused it",
  reached: "somebody at the practice was told",
  voicemail: "a voicemail was left",
  unreachable: "nobody answered",
  wrong_contact: "the number reached somebody else, or nobody at that practice",
} as const satisfies Record<Exclude<TrailReasonCode, "">, string>;

export function reasonSentence(code: string): string {
  return (REASON_SENTENCES as Record<string, string>)[code] ?? code;
}

/** A trail item's React key: the queued step and its terminal step share an id. */
export function stepKey(step: TrailStep): string {
  return `${step.step_id}:${step.kind}`;
}

/** Whether this state is one a referring practice can close with one action. */
export function awaitsAcknowledgement(finding: ReportFinding): boolean {
  return finding.acknowledgement_state === "awaiting_acknowledgement";
}
