import { PUBLIC_SUBSCRIPTION_PLANS, PUBLIC_SUBSCRIPTION_SUMMARY } from "../marketing/subscriptionPlans";

/** Public information is separate from versioned, practice-specific signing documents. */
export const PUBLIC_AGREEMENT_INFORMATION = [
  {
    id: "baa",
    title: "Customer Business Associate Agreement",
    file: "plumara-customer-baa-information.md",
    text: `# Customer Business Associate Agreement information

## 1 Privacy responsibilities

The customer Business Associate Agreement (BAA) describes how Pluma Solutions LLC handles protected health information on behalf of your practice. Your practice-specific agreement identifies the parties, covered records, contacts, and applicable responsibilities.

| Area | What the BAA covers |
| --- | --- |
| Patient information | Permitted uses and disclosures, safeguards, and authorized access |
| Service providers | Responsibilities for subcontractors that handle protected information |
| Record stewardship | Incident reporting, patient rights support, and data return or retention |

## 2 Your clinical workflow

Plumara provides case management software. Reading professionals and their practices provide clinical services and remain responsible for interpretation, report content, and clinical decisions.

Use the secure practice portal for patient records, imaging, and reports. Keep clinical content out of ordinary email, payment descriptions, and processor metadata.

## 3 Practice-specific agreements

Use your authenticated practice account for customer details and agreement records. Your signed agreement governs your service and data-handling responsibilities.
`,
  },
  {
    id: "subscription",
    title: "Software Plan Terms",
    file: "plumara-subscription-information.md",
    text: `# Software plan information

## 1 Software plans

${PUBLIC_SUBSCRIPTION_SUMMARY}

| Monthly rate | Included case volume |
| --- | --- |
${PUBLIC_SUBSCRIPTION_PLANS.map(plan => `| $${String(plan.monthlyRate)} | Up to ${String(plan.caseLimit)} cases per month |`).join("\n")}

Monthly subscriptions are paid in advance. New cases require an active paid subscription.

There is no long-term commitment. Your practice-specific agreement identifies the selected plan, included services, counted case events, billing dates, and agreed charges.

## 2 Clinical fees

Your reading practice sets its own radiology service fees. These are separate from Plumara software charges. Plumara charges no platform fee on clinical payments. Payment processor charges are separate.

## 3 Your account

Use your practice’s billing settings to manage subscription and payment details. Keep your authorized users, business contacts, and payment method current. Your signed subscription agreement governs your service.
`,
  },
  {
    id: "transition",
    title: "Cancellation, Termination, and Data Transition",
    file: "plumara-data-transition-information.md",
    text: `# Cancellation and data transition information

## 1 Ending your subscription

Your subscription and transition schedule identify how to cancel, the effective service end date, and any applicable final charges or refunds. There is no long-term subscription commitment or early termination penalty.

## 2 Access and export

Cancellation does not remove required access to patient information. The transition schedule covers secure read-only access, standard exports, authorized recipients, and lawful record retention. New case activity and continued paid workflows follow your subscription’s service period.

## 3 Continuity and privacy

Keep your privacy and transition contacts current. Your practice remains responsible for downloaded records, clinical continuity, and its separate clinical invoices. The customer BAA and your signed transition schedule govern data-handling responsibilities.
`,
  },
] as const;
