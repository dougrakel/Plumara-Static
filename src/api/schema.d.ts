/** Trimmed from the Plumara API's generated OpenAPI types: only the shapes the static pages use. */
export interface components {
    schemas: {
        AcknowledgementState: "not_required" | "awaiting_acknowledgement" | "acknowledged" | "acknowledged_by_phone" | "awaiting_delivery" | "delivered";
        FindingCategoryValue: "none" | "category_1" | "category_2" | "category_3";
        PhoneCallOutcomeValue: "reached" | "voicemail" | "unreachable" | "wrong_contact";
        PreviewWorklistItemOut: {
            capabilities: components["schemas"]["WorklistCapabilitiesOut"];
            /** Clinical Question */
            clinical_question: string | null;
            /**
             * Date Of Birth
             * Format: date
             */
            date_of_birth: string;
            /**
             * Due At
             * Format: date-time
             */
            due_at: string;
            /** Family Name */
            family_name: string;
            /** Given Name */
            given_name: string;
            /**
             * Item Id
             * Format: uuid
             */
            item_id: string;
            /**
             * Order Id
             * Format: uuid
             */
            order_id: string;
            owner: components["schemas"]["WorklistOwnerOut"] | null;
            /** Owner Since */
            owner_since: string | null;
            /** Practice Name */
            practice_name: string;
            priority: components["schemas"]["WorklistPriority"];
            /**
             * Received At
             * Format: date-time
             */
            received_at: string;
            status: components["schemas"]["WorklistStatus"];
            /** Studies */
            studies: components["schemas"]["PreviewWorklistStudyOut"][];
            /**
             * Submitted At
             * Format: date-time
             */
            submitted_at: string;
            /** Timeline */
            timeline: components["schemas"]["WorklistTimelineEventOut"][];
            /** Timeline Truncated */
            timeline_truncated: boolean;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Version */
            version: number;
        };
        PreviewWorklistStudyOut: {
            /** Download Eligible */
            download_eligible: boolean;
            modality: components["schemas"]["ServiceLineCode"];
            /** Previews */
            previews: components["schemas"]["StudyPreviewOut"][];
            /**
             * Study Id
             * Format: uuid
             */
            study_id: string;
        };
        ReportFindingOut: {
            /** Acknowledged At */
            acknowledged_at: string | null;
            /** Acknowledged By Email */
            acknowledged_by_email: string | null;
            /** Acknowledged By Id */
            acknowledged_by_id: string | null;
            acknowledgement_state: components["schemas"]["AcknowledgementState"];
            current_category: components["schemas"]["FindingCategoryValue"];
            /** Delivered At */
            delivered_at: string | null;
            /** Flag Chain Head Sha256 */
            flag_chain_head_sha256: string | null;
            /** Flag Id */
            flag_id: string | null;
            /** Flagged At */
            flagged_at: string | null;
            /** Phone Call Closed At */
            phone_call_closed_at: string | null;
            phone_call_outcome: components["schemas"]["PhoneCallOutcomeValue"] | null;
            signed_category: components["schemas"]["FindingCategoryValue"];
        };
        ReportTrailStepOut: {
            /** Actor Email */
            actor_email: string | null;
            /** Actor Id */
            actor_id: string | null;
            /** Addendum Sequence */
            addendum_sequence: number | null;
            category: components["schemas"]["FindingCategoryValue"] | null;
            /** Chain Head Sha256 */
            chain_head_sha256: string | null;
            kind: components["schemas"]["TrailStepKind"];
            /**
             * Occurred At
             * Format: date-time
             */
            occurred_at: string;
            previous_category: components["schemas"]["FindingCategoryValue"] | null;
            reason_code: components["schemas"]["TrailReasonCode"];
            /**
             * Step Id
             * Format: uuid
             */
            step_id: string;
        };
        ServiceLineCode: "cbct" | "panoramic" | "cephalometric" | "intraoral" | "tmj_mri";
        StudyPreviewKind: "key_slice" | "thumbnail";
        StudyPreviewOut: {
            /** Height */
            height: number;
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Image Url */
            image_url: string;
            /** Index */
            index: number;
            kind: components["schemas"]["StudyPreviewKind"];
            /** Width */
            width: number;
        };
        TrailReasonCode: "" | "preference_disabled" | "access_revoked" | "recipient_inactive" | "address_unavailable" | "provider_failure" | "reached" | "voicemail" | "unreachable" | "wrong_contact";
        TrailStepKind: "flagged" | "category_changed" | "notification_queued" | "notification_sent" | "notification_cancelled" | "notification_failed" | "delivery_receipt" | "acknowledged" | "escalation_renotified" | "escalation_alternate_contact" | "escalation_phone_call" | "phone_call_recorded" | "phone_reached";
        WorklistCapabilitiesOut: {
            /** Can Assign */
            can_assign: boolean;
            /** Can Claim */
            can_claim: boolean;
            /** Can Release */
            can_release: boolean;
        };
        WorklistOwnerOut: {
            /** Email */
            email: string | null;
            /** Is Current User */
            is_current_user: boolean;
            /** User Id */
            user_id: string | null;
        };
        WorklistPriority: "routine" | "expedited_72h" | "priority_24h" | "stat_business_day";
        WorklistStatus: "received" | "pending" | "completed" | "finalized";
        WorklistTimelineEventOut: {
            /**
             * Action
             * @enum {string}
             */
            action: "order_submitted" | "worklist_received" | "worklist_claimed" | "worklist_assigned" | "worklist_released" | "worklist_completed" | "worklist_finalized";
            /**
             * Event Id
             * Format: uuid
             */
            event_id: string;
            /**
             * From Status
             * @enum {string}
             */
            from_status: "submitted" | "received" | "pending" | "completed";
            /**
             * Occurred At
             * Format: date-time
             */
            occurred_at: string;
            to_status: components["schemas"]["WorklistStatus"];
        };
    };
}
