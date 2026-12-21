import { PRODUCT_ATTRIBUTION } from "./publicContact";
import { PUBLIC_SUBSCRIPTION_SUMMARY } from "./subscriptionPlans";

export const DEFAULT_AVAILABILITY_ANSWER = "Sign in to your practice portal, or contact sales to set up Plumara for your team. Explore the fictional demo to try the workflow, and visit Trust & privacy to learn how patient information is protected.";

const practiceQuestions = [
  {
    question: "Does Plumara integrate with my existing viewer and practice software?",
    answer: "Keep reading studies in your diagnostic viewer and using your existing PACS, imaging hardware, and dental practice software. Referring teams can send imaging and documents through your Plumara portal, and readers can upload a PDF report. If you need files or reports to move automatically between systems, ask us to confirm what works with your setup and what onboarding would cost.",
  },
  {
    question: "What happens to our cases and reports if we leave Plumara?",
    answer: "Review your transition schedule before you sign. It covers secure read-only access, standard exports, who can receive them, and how long records are kept. Your practice plans how it will keep reading and delivering reports after the service ends. See Customer agreements for the cancellation and data transition terms.",
  },
  {
    question: "How do patients get a scan or a copy of a report?",
    answer: "If you’re a patient, contact your dentist or referring practice to arrange a scan or request a report. Plumara serves oral radiology reading practices and the dental practices and imaging centers that send them cases.",
  },
];

export function landingFaq(availabilityAnswer = DEFAULT_AVAILABILITY_ANSWER, includePracticeQuestions = false) {
  return [
    { question: "Who makes Plumara?", answer: `${PRODUCT_ATTRIBUTION} We build tools for practice workflows. Reading professionals and their practices provide clinical services and remain responsible for report content and clinical decisions.` },
    { question: "What is Plumara?", answer: "Plumara is an oral radiology case management system for oral radiologists. It gives oral and maxillofacial radiologists one portal to receive cases, organize their work, send reports, and get paid. It also connects the referring practices and imaging centers they work with." },
    { question: "How much does Plumara cost?", answer: `${PUBLIC_SUBSCRIPTION_SUMMARY} No long-term commitment. Radiology service fees are separate and are set by your reading practice.` },
    { question: "Is the workflow easy to use?", answer: "Plumara is designed to be user-friendly and intuitive, with clear steps for receiving cases, organizing your worklist, sending reports, and managing payment. Explore the fictional demo to get a feel for the workflow." },
    { question: "Can the portal look like our practice?", answer: "Yes. Practices can configure their portal identity, logo, color palette, and service offerings. Your referral network gets a practice-branded experience, with Plumara identified as the platform behind it." },
    { question: "How does Plumara support HIPAA compliance?", answer: "Plumara protects case information with role-based access, encryption, audit records, and secure report sharing. Business associate agreements define data-handling responsibilities. Your practice manages its users, devices, and clinical decisions. Our Trust & privacy page explains these protections." },
    { question: "Does Plumara replace a diagnostic viewer?", answer: "No. Readers interpret imaging on their own appropriate diagnostic workstations. In-app previews are for reference only. Plumara connects intake, reporting, and follow-up around that clinical work." },
    { question: "Can we use our own reports?", answer: "Yes. Use guided report templates or upload your own PDF report, then review, sign, and send it through Plumara. Your practice remains responsible for the final report." },
    { question: "Can we start using Plumara now?", answer: availabilityAnswer },
    { question: "Who sets the fees for radiology services?", answer: "Your reading practice sets its own fees for interpretation and reports. Plumara brings service pricing, invoices, and payment status into the case workflow. Plumara software charges are separate from clinical payments. Plumara charges no platform fee on clinical payments; payment processor charges are separate." },
    ...(includePracticeQuestions ? practiceQuestions : []),
  ];
}
