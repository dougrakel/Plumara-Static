import { MarketingHeader } from "../src/marketing/MarketingHeader";
import { PublicFooter } from "./PublicFooter";
import { PageHeading, SkipLink } from "../src/app/RouteAnnouncer";
import { PUBLIC_SUBSCRIPTION_SUMMARY } from "../src/marketing/subscriptionPlans";
import "../src/marketing/landing.css";
import "@plumara/ui/tokens.css";
import "./workflow.css";
import { siteUrl } from "../src/siteUrl";

type WorkflowTopicData = {
  key: string;
  label: string;
  title: string;
  intro: string;
  sections: readonly { heading: string; text: string }[];
  table?: {
    caption: string;
    columns: readonly [string, string];
    rows: readonly (readonly [string, string, string])[];
  };
  question: string;
  answer: string;
};

export const WORKFLOW_TOPICS = [
  {
    key: "radiology-workflow", label: "Radiology workflow", title: "Oral radiology case management. From referral to payment.",
    intro: "Plumara is an oral radiology case management system for oral radiologists. It brings case intake, worklist organization, report delivery, and payment into one intuitive portal. Your team can follow each case while you focus on interpretation.",
    sections: [
      { heading: "Receive cases through your own portal", text: "Give referring practices and imaging centers a familiar place to send CBCT studies, panoramic imaging, referral documents, and clinical questions. Your portal reflects your practice’s logo, colors, services, and published turnaround information. You decide which services you offer and what a referral needs to include." },
      { heading: "Organize your worklist", text: "See what has arrived, what needs review, and who is reading each case. Assign readers, follow case progress, and keep priorities and deadlines in view. Plumara’s user-friendly workflow brings those daily tasks together so your team can see the next step." },
      { heading: "Prepare and send your reports", text: "Interpret studies on your own diagnostic workstation, then use reusable report templates or upload your own PDF report. Keep referral information and prior-study context alongside the case. Review, sign, and send your completed report to the referring practice through the portal." },
      { heading: "Keep communication with the case", text: "Case-linked conversations, report notifications and tracked acknowledgments of actionable findings help your team follow through. Referring practices can follow their case progress and find reports in the same place, with clinical information kept inside the practice workspace." },
      { heading: "Manage invoices and get paid", text: "Set your own radiology service fees, manage invoices, and follow payment status alongside your cases. Plumara connects the administrative side of your practice with the reporting workflow, from the first referral through payment. Your practice remains responsible for its clinical services and charges." },
    ],
    question: "Ready for a clearer case workflow?", answer: "Tell us how referrals reach your oral radiology practice today and where organizing cases, reporting, or payment takes extra work. Explore the fictional demo or talk with us about the right monthly plan for your team.",
  },
  {
    key: "referral-management", label: "Referral management", title: "A referral portal for your oral radiology practice.",
    intro: "Plumara gives oral radiologists a practice-branded portal for receiving and managing referrals. Bring imaging, clinical questions, and supporting documents together. Organize incoming cases and keep your referring practices informed from submission to report delivery.",
    sections: [
      { heading: "Make the portal feel like your practice", text: "Use your practice’s logo, colors, service offerings, and published turnaround information. Give your referral network a familiar front door and a clear understanding of the services you provide. Plumara is identified as the software behind your practice’s portal." },
      { heading: "Receive the study and its context together", text: "Referring teams submit imaging, the clinical question, and supporting documents in one place. Keep each case’s information together and see which submissions need attention before they are ready to read. Your practice sets its own submission requirements." },
      { heading: "Connect your referral network", text: "Manage your referring practices and imaging centers alongside your cases. Referring teams can follow their own submissions, while imaging centers have a defined place in the handoff. Each team sees the cases they are authorized to work with." },
      { heading: "Keep the handoff clear through delivery", text: "Follow case progress, keep conversations with the case, and return signed reports through the portal. Report notifications and acknowledgments of actionable findings help keep follow-up organized. Your oral radiology practice provides the interpretation and sets its own service fees." },
    ],
    question: "What does your referral network need?", answer: "Tell us about your oral radiology practice, referral partners, and submission process. We can discuss your branded portal, monthly plan, and onboarding needs. Please do not send patient information, imaging, or referral documents by email.",
  },
  {
    key: "radiology-reporting", label: "Structured reporting", title: "Oral radiology reports. Created and delivered your way.",
    intro: "Plumara helps oral radiologists manage the work around each report. Use guided templates or upload your own PDF. Keep case information close at hand, then review, sign, and send your report to the referring practice. Reporting stays connected to your case workflow and billing.",
    sections: [
      { heading: "Use templates or your own PDF reports", text: "Reusable templates give your reports a consistent structure, while PDF uploads let you work with the report format you already use. Choose the approach that fits your oral radiology practice. Your findings and clinical judgment remain your own." },
      { heading: "Keep the case context close", text: "Find the clinical question, referral documents, and available prior studies alongside the case and report draft. Interpret imaging on your own appropriate diagnostic workstation; Plumara organizes the reporting process around that work. In-app previews are for reference only." },
      { heading: "Review and sign with confidence", text: "Review your report before signing and sending it. You remain responsible for the final report and clinical decisions." },
      { heading: "Send the report and follow through", text: "Deliver signed reports through your practice portal, keep conversations with the case, and follow acknowledgments of actionable findings. Manage invoices and payment status alongside the reporting workflow. Your practice sets its own fees for interpretation and reports." },
    ],
    question: "How does your practice report?", answer: "Tell us about your report format, team workflow, and business needs. Explore the fictional demo and talk with us about how Plumara’s reporting workflow could fit your oral radiology practice. Please keep patient examples and clinical documents out of your inquiry.",
  },
  {
    key: "oral-radiology-case-management",
    label: "Oral radiology case management",
    title: "Case management for oral radiology practices",
    intro: "Follow each referral from the day the study arrives to the signed report and paid invoice. Plumara gives reading practices, referring dentists, and imaging centers one place to handle the work around an interpretation.",
    sections: [
      { heading: "Give referring practices a clear place to send cases", text: "Use a practice-branded referral portal to receive CBCT and panoramic studies, clinical questions, and supporting documents. Your team can check what arrived and what still needs follow-up." },
      { heading: "Keep reading in your diagnostic viewer", text: "Use your worklist to assign readers and track priorities, case status, and turnaround. Interpret the study on your own diagnostic workstation, then prepare a report from a template or upload your own PDF." },
      { heading: "Return the report and follow the invoice", text: "Send the signed report back through the portal and track acknowledgment of actionable findings. Your practice sets its own reading fees. Plumara charges no platform fee on clinical payments. Payment processor charges are separate." },
    ],
    table: {
      caption: "What changes when you manage work by case",
      columns: ["Separate tools", "A case management portal"],
      rows: [
        ["Intake", "Imaging, clinical questions, and referral documents may arrive separately.", "Referring teams submit the study and its context together."],
        ["Worklist", "Your team reconciles assignments and deadlines across inboxes and spreadsheets.", "Readers, priorities, and deadlines are visible in one worklist."],
        ["Report and payment", "Your team checks report delivery and invoices in separate systems.", "Your team can track the signed report and payment status alongside the case."],
      ],
    },
    question: "How do referrals reach your practice today?",
    answer: "Tell us how you receive studies, assign reads, and return reports. We can walk through where Plumara would fit and discuss your existing software and onboarding needs.",
  },
  {
    key: "vs/dentread",
    label: "Plumara vs. Dentread OS",
    title: "Plumara vs. Dentread OS",
    intro: "Both products handle dental imaging workflows. Plumara is built for oral radiology practices that receive referrals, read studies, and send their own signed reports. Dentread OS serves dental clinics, imaging centers, and labs with a broader set of tools.",
    sections: [
      { heading: "Start with the work your team does", text: "In Plumara, the reading practice runs its own referral portal, worklist, reporting, and invoicing. Dentread OS offers a dental practice management system, an imaging archive and viewer, and a service that lets teams order radiologist reports." },
      { heading: "Compare software charges and reading fees separately", text: "Plumara publishes monthly software prices based on case volume. Your practice sets its own reading fees. Plumara charges no platform fee on clinical payments. Payment processor charges are separate." },
    ],
    table: {
      caption: "Plumara and Dentread OS by workflow",
      columns: ["Plumara", "Dentread OS"],
      rows: [
        ["Main users", "Oral radiology reading practices and their referral networks.", "Dental clinics, imaging centers, and labs."],
        ["Imaging", "Readers use their own diagnostic viewer. In-app previews are for reference.", "Cloud PACS with a 2D and 3D viewer."],
        ["Reports", "Your readers write or upload, sign, and deliver their own reports.", "Clinics can order written reports. Dentread also offers reporting tools for imaging centers."],
        ["Pricing", "Four published monthly software plans. Your practice sets reading fees.", "Dentread shares regional service pricing on request and uses a wallet for service payments."],
        ["Evaluate", "Try the workflow with fictional cases in the public demo. Talk with sales about practice access.", "Dentread advertises a 30-day trial with setup and training."],
      ],
    },
    question: "Want to see the reading-practice workflow?",
    answer: "Walk through a fictional case in the Plumara demo, or tell us how your practice handles referrals and reports today.",
  },
] as const satisfies readonly WorkflowTopicData[];

export type WorkflowTopic = (typeof WORKFLOW_TOPICS)[number]["key"];
export const isWorkflowTopic = (value: string | undefined): value is WorkflowTopic => WORKFLOW_TOPICS.some(topic => topic.key === value);

export function WorkflowLinks() {
  return <section className="plumara-section plumara-container plumara-workflow-guides" aria-labelledby="workflow-guides-heading">
    <p className="plumara-eyebrow">EXPLORE THE WORKFLOW</p>
    <h2 id="workflow-guides-heading">More clarity.<br /><em>At every handoff.</em></h2>
    <p>See how Plumara’s case management system helps oral radiologists receive referrals, organize cases, send reports, and manage payment.</p>
    <nav className="plumara-workflow-guides__links" aria-label="Radiology workflow guides">{WORKFLOW_TOPICS.map(topic => <a className="plumara-workflow-guides__link" href={siteUrl(`/${topic.key}/`)} key={topic.key}><span>{topic.label}</span><span aria-hidden="true">↗</span></a>)}</nav>
  </section>;
}

export function WorkflowPage({ topic: key }: { topic: WorkflowTopic }) {
  const topic: WorkflowTopicData | undefined = WORKFLOW_TOPICS.find(value => value.key === key);
  if (!topic) throw new Error("Unknown public workflow topic");
  return <div className="plumara-site">
    <SkipLink targetId="main" />
    <MarketingHeader />
    <main id="main" tabIndex={-1}>
      <section className="plumara-section plumara-container plumara-guide-hero">
        <a className="plumara-text-link" href={siteUrl("/")}>← Plumara home</a>
        <p className="plumara-eyebrow">ORAL & MAXILLOFACIAL RADIOLOGY · {topic.label.toUpperCase()}</p>
        <PageHeading documentTitle="Radiology, connected">{topic.title}</PageHeading>
        <p className="plumara-hero__description">{topic.intro}</p>
        <p className="plumara-hero__note"><span className="plumara-status-dot" />Your practice. Your portal. Your workflow.</p>
      </section>
      <div className="plumara-container plumara-guide-sections">{topic.sections.map((section, index) => <section className="plumara-guide-section" key={section.heading}><span className="plumara-eyebrow" aria-hidden="true">0{index + 1}</span><div><h2>{section.heading}</h2><p>{section.text}</p></div></section>)}</div>
      {topic.table && <div className="plumara-container plumara-guide-comparison">
        <table>
          <caption>{topic.table.caption}</caption>
          <thead><tr><th scope="col">Workflow</th>{topic.table.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
          <tbody>{topic.table.rows.map(([label, first, second]) => <tr key={label}><th scope="row">{label}</th><td>{first}</td><td>{second}</td></tr>)}</tbody>
        </table>
        {key === "vs/dentread" && <p>Dentread OS information checked <time dateTime="2026-11-07">November 7, 2026</time>. Sources: <a href="https://dentread.com/" rel="noreferrer">product overview</a>, <a href="https://dentread.com/image-management" rel="noreferrer">imaging workflow</a>, and <a href="https://dentread.com/faq" rel="noreferrer">pricing and service FAQ</a>.</p>}
      </div>}
      <section className="plumara-container plumara-guide-launch" aria-labelledby="subscription-heading"><h2 id="subscription-heading">A monthly plan for your practice.</h2><p>{PUBLIC_SUBSCRIPTION_SUMMARY} No long-term commitment. Your practice sets its own radiology service fees.</p><a className="plumara-text-link" href={siteUrl("/#pricing")}>Explore monthly pricing <span aria-hidden="true">↗</span></a></section>
      <section className="plumara-container plumara-guide-launch" aria-labelledby="privacy-heading"><h2 id="privacy-heading">Keep your case workflow protected.</h2><p>Use your practice portal to work with patient information and imaging. Learn about authorized access, protected storage, secure report sharing, and your practice’s privacy responsibilities.</p><a className="plumara-text-link" href={siteUrl("/trust/")}>Read about trust & privacy <span aria-hidden="true">↗</span></a></section>
      <WorkflowLinks />
    </main>
    <PublicFooter />
  </div>;
}
