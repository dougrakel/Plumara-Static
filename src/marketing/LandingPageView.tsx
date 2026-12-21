import { MarketingHeader } from "./MarketingHeader";
import { DEMO_URL } from "./demo";
import { useState } from "react";
import type { ReactNode } from "react";
import type { MarketingLink } from "./navigation";

import { PageHeading, SkipLink } from "../app/RouteAnnouncer";
import { PlumaraBrand } from "../branding/PlumaraBrand";
import { landingFaq, DEFAULT_AVAILABILITY_ANSWER } from "./landingFaq";
import { COMPANY_NAME, PRODUCT_ATTRIBUTION } from "./publicContact";
import { PUBLIC_SUBSCRIPTION_PLANS } from "./subscriptionPlans";
import "./landing.css";
import { siteUrl } from "../siteUrl";

type IconName = "arrow" | "upload" | "report" | "message" | "shield" | "brand" | "billing" | "check" | "grid";
const paths: Record<IconName, string> = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  upload: "M12 16V3m-5 5 5-5 5 5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5",
  report: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9m-6-6v6h6M8 13h8m-8 4h5",
  message: "M21 11a8 8 0 0 1-8 8H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4ZM7 8h10M7 12h6",
  shield: "M12 3 3 7v5c0 5 9 9 9 9s9-4 9-9V7Zm-4 9 3 3 5-6",
  brand: "M4 4h6v6H4Zm10 0h6v6h-6ZM4 14h6v6H4Zm13-1v8m-4-4h8",
  billing: "M5 3h14v18l-3-2-4 2-4-2-3 2ZM8 8h8m-8 4h8m-8 4h4",
  check: "m5 12 4 4L19 6",
  grid: "M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z",
};

function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return <svg className={`plumara-icon ${className}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

export { MarketingArrow } from "./MarketingHeader";

const features: readonly { icon: IconName; title: string; text: string }[] = [
  { icon: "brand", title: "Your practice. Your identity.", text: "A branded referral portal with your logo, colors, services, and published turnaround information. A familiar front door for your referral network." },
  { icon: "upload", title: "Receive cases in one place.", text: "Give referring teams a clear place to send imaging, clinical questions, and referral documents. Keep the information for each case together from the first submission." },
  { icon: "report", title: "Create and send your reports.", text: "Use guided report templates or upload your own PDF, then review, sign, and send your report to the referring practice. Keep prior studies close at hand to support your review." },
  { icon: "message", title: "Keep everyone in the loop.", text: "Case-linked messages, report notifications, and tracked acknowledgment of actionable findings connect your team with referring practices." },
  { icon: "billing", title: "Get paid for your expertise.", text: "Set your own radiology service fees, manage invoices, and follow payment status alongside your cases. Keep the business side of your practice connected to the work you do." },
  { icon: "grid", title: "Know what needs your attention.", text: "An intuitive worklist helps you organize incoming cases, assign readers, and follow progress. Keep priorities, deadlines and turnaround information in view as your team moves through the day." },
];

const audiences = [
  { label: "Radiology practices", title: "More room for your expertise.", text: "Manage the full case workflow in one portal: receive referrals, organize your worklist, send reports, and get paid. Give your referral network an experience that feels like your practice, with clear next steps for your team.", points: ["Your own branded referral portal", "Report templates or your own PDF reports", "Case priorities, deadlines, invoices, and payment status"] },
  { label: "Referring practices", title: "A clearer path from referral to report.", text: "Send studies and clinical context to your reading practice, follow case progress, and find reports and conversations together. Your team sees the cases that belong to your practice.", points: ["Guided imaging and document submission", "Case status and secure conversations", "Reports and actionable finding acknowledgments"] },
  { label: "Imaging centers", title: "Keep the handoff connected.", text: "Support imaging referrals with a defined place in the workflow. Link submissions to the appropriate referring practice and follow the referrals your center is authorized to see.", points: ["Connected center and practice directory", "Attributed referral tracking", "Purpose-built, permission-based access"] },
] as const;

function ProductPreview() {
  return <figure className="plumara-preview" aria-label="Illustrative Plumara worklist preview showing cases marked ready to read, in progress, and report signed">
    <div className="plumara-preview__window"><span /><span /><span /><span className="plumara-preview__window-label">A little more clarity, every day.</span></div>
    <div className="plumara-preview__app">
      <aside className="plumara-preview__sidebar" aria-hidden="true">
        <img src={siteUrl("/brand/plumara-logo-256.png?v=w06")} width="32" height="32" alt="" />
        <span className="plumara-preview__nav-active"><Icon name="grid" /></span><Icon name="upload" /><Icon name="report" /><Icon name="message" />
        <span className="plumara-preview__avatar">P</span>
      </aside>
      <div className="plumara-preview__content">
        <div className="plumara-preview__practice"><span>Your radiology practice</span><span className="plumara-preview__sample">Preview</span></div>
        <div className="plumara-preview__heading"><div><span className="plumara-preview__eyebrow">A WORKFLOW THAT FLOWS</span><h2>Your worklist, in focus.</h2></div><span className="plumara-preview__plus" aria-hidden="true">+</span></div>
        <div className="plumara-preview__metrics"><div><span>To review</span><strong>03</strong></div><div><span>In progress</span><strong>02</strong></div><div><span>Reports ready</span><strong>08</strong></div></div>
        <div className="plumara-preview__list-heading"><strong>Recent studies</strong><span>All studies <Icon name="arrow" /></span></div>
        <div className="plumara-preview__rows">
          {[{ study: "CBCT · Full field", state: "Ready to read", tone: "ready" }, { study: "CBCT · Limited field", state: "In progress", tone: "progress" }, { study: "Panoramic study", state: "Report signed", tone: "signed" }].map(row => <div className="plumara-preview__row" key={row.study}><span className="plumara-preview__study-icon"><Icon name="report" /></span><div><strong>{row.study}</strong><span>Example referral</span></div><span className={`plumara-preview__status plumara-preview__status--${row.tone}`}>{row.state}</span></div>)}
        </div>
        <div className="plumara-preview__complete"><Icon name="check" /><span>From first referral to signed report. Connected.</span></div>
      </div>
    </div>
    <figcaption>Illustrative preview · no patient data</figcaption>
  </figure>;
}

/** Existing presentation, with application destinations supplied by its caller. */
export function LandingPageView({ Link, header, footer, navigationExtra, footerExtra, navigationAction, heroAction, publicWorkflowContent, publicFaq, testimonials, usageProof, heroPreview, platformScreenshots, availabilityNote = "Your practice. Your portal. Your workflow.", availabilityAnswer = DEFAULT_AVAILABILITY_ANSWER }: {
 header?: ReactNode; footer?: ReactNode;
 Link: MarketingLink;
 navigationExtra?: ReactNode; footerExtra?: ReactNode; navigationAction?: ReactNode; heroAction?: ReactNode;
 publicWorkflowContent?: ReactNode;
 
 publicFaq?: boolean;
 testimonials?: ReactNode;
 usageProof?: ReactNode;
 heroPreview?: ReactNode;
 platformScreenshots?: ReactNode;
 availabilityNote?: string; availabilityAnswer?: string;
}) {
  const [audience, setAudience] = useState(0);
  const selected = audiences[audience] ?? audiences[0];

  return <div className="plumara-site">
    <SkipLink targetId="main" />
    {header ?? <MarketingHeader Link={Link} home navigationExtra={navigationExtra} navigationAction={navigationAction} />}

    <main id="main" tabIndex={-1}>
      <section className="plumara-hero plumara-container" aria-labelledby="hero-heading">
        <div className="plumara-hero__copy">
          <p className="plumara-eyebrow"><span className="plumara-eyebrow__line" />CASE MANAGEMENT FOR ORAL RADIOLOGISTS</p>
          <PageHeading documentTitle="Radiology, connected"><span id="hero-heading">Oral radiology.<br /><em>Made simpler.</em></span></PageHeading>
          <p className="plumara-hero__description">Plumara is an oral radiology case management system for oral radiologists. Receive cases, organize your worklist, send reports, and get paid through one intuitive portal built around your practice.</p>
          <p className="plumara-hero__subscription">Monthly plans from <strong>${PUBLIC_SUBSCRIPTION_PLANS[0].monthlyRate}</strong>. No long-term commitment.</p>
          {usageProof}
          <p className="plumara-hero__privacy"><Icon name="shield" /><Link to="/trust">Designed to support HIPAA compliance</Link></p>
          <div className="plumara-actions">{heroAction}<a className="plumara-button" href={DEMO_URL}>Try the interactive demo <Icon name="arrow" /></a></div>
          <p className="plumara-hero__note"><span className="plumara-status-dot" />{availabilityNote}</p>
        </div>
        <div className="plumara-hero__visual"><div className="plumara-orbit" aria-hidden="true"><span /><span /><span /></div>{heroPreview ?? <ProductPreview />}<div className="plumara-hero__caption"><span className="plumara-hero__caption-line" />Built around your practice. And the people behind it.</div></div>
      </section>

      <div className="plumara-principles plumara-container" aria-label="Platform principles"><p><span>01</span>Your practice. Your portal.</p><p><span>02</span>A user-friendly case workflow.</p><p><span>03</span>Flexible plans. No long-term commitment.</p></div>

      <section id="platform" className="plumara-section plumara-container" aria-labelledby="platform-heading">
        <div className="plumara-section__intro"><div><p className="plumara-eyebrow">ORAL RADIOLOGY CASE MANAGEMENT</p><h2 id="platform-heading">Your cases, organized.<br /><em>Your day, simplified.</em></h2></div><p>From CBCT and panoramic referrals to the final report and payment, Plumara brings your daily practice tasks into one easy-to-follow workflow.</p></div>
        <div className="plumara-features">{features.map((feature, index) => <article className="plumara-feature" key={feature.title}><div className="plumara-feature__top"><Icon name={feature.icon} /><span>0{index + 1}</span></div><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div>
        {platformScreenshots}
        <p className="plumara-platform-note">Your practice controls its workflow and team access. <Link to="/trust">Learn about trust & privacy <Icon name="arrow" /></Link></p>
      </section>

      <section id="how-it-works" className="plumara-workflow" aria-labelledby="workflow-heading"><div className="plumara-container plumara-section">
        <p className="plumara-eyebrow">FROM CASE TO PAYMENT</p><div className="plumara-section__intro"><h2 id="workflow-heading">Four clear steps.<br /><em>One connected portal.</em></h2><p>A user-friendly workflow for oral and maxillofacial radiology, with clear next steps from the moment a case arrives.</p></div>
        <ol className="plumara-steps">{[
          { title: "Receive cases", text: "Referring teams send imaging, clinical questions, and documents through your practice-branded portal.", icon: "upload" as const },
          { title: "Organize your work", text: "Review new cases, assign readers, and keep track of priorities, progress, and deadlines.", icon: "grid" as const },
          { title: "Send reports", text: "Complete your interpretation, prepare or upload your report, then review, sign, and send it to the referring practice.", icon: "report" as const },
          { title: "Get paid", text: "Manage your service fees, invoices, and payment status in the same workflow as your cases.", icon: "billing" as const },
        ].map((step, index) => <li key={step.title}><div className="plumara-step__top"><span>0{index + 1}</span><Icon name={step.icon} /></div><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      </div></section>

      <section className="plumara-section plumara-container plumara-audience" aria-labelledby="audience-heading">
        <div><p className="plumara-eyebrow">BUILT FOR THE WHOLE CONNECTION</p><h2 id="audience-heading">Your people.<br /><em>On the same page.</em></h2><div className="plumara-audience__choices" role="group" aria-label="Explore your team’s workflow">{audiences.map((item, index) => <button type="button" aria-pressed={audience === index} aria-controls="audience-detail" onClick={() => { setAudience(index); }} key={item.label}>{item.label}<Icon name="arrow" /></button>)}</div></div>
        <div id="audience-detail" className="plumara-audience__detail" aria-live="polite" aria-atomic="true"><span className="plumara-audience__symbol" aria-hidden="true"><Icon name={audience === 0 ? "brand" : audience === 1 ? "message" : "upload"} /></span><p className="plumara-eyebrow">{selected.label}</p><h3>{selected.title}</h3><p>{selected.text}</p><ul>{selected.points.map(point => <li key={point}><Icon name="check" />{point}</li>)}</ul></div>
      </section>

      <section className="plumara-trust-band plumara-container" aria-labelledby="trust-heading"><div className="plumara-trust-band__icon"><Icon name="shield" /></div><div><p className="plumara-eyebrow">HIPAA & PATIENT PRIVACY</p><h2 id="trust-heading">Designed to support HIPAA compliance.</h2><p>Plumara supports your practice’s patient privacy responsibilities with protected case information, access for authorized team members, secure report sharing, and business associate agreements.</p></div><Link className="plumara-text-link" to="/trust">Visit trust & privacy <Icon name="arrow" /></Link></section>

      <section id="pricing" className="plumara-section plumara-container plumara-pricing" aria-labelledby="pricing-heading">
        <div>
          <p className="plumara-eyebrow">FLEXIBLE PLANS</p>
          <h2 id="pricing-heading">At your pace.<br /><em>Room to grow.</em></h2>
          <p>Choose a monthly plan around your case volume, with no long-term commitment. Every plan includes the tools to keep your case workflow connected.</p>
          <h3 className="plumara-pricing__included-heading">Built around your case workflow.</h3>
          <ul className="plumara-pricing__included">{["Your own practice-branded referral portal", "Case intake and an organized worklist", "Report templates and PDF report uploads", "Team and referral-network management", "Invoicing and payment status"].map(item => <li key={item}><Icon name="check" />{item}</li>)}</ul>
          <p className="plumara-pricing__service-fees">These plans pay for Plumara’s software. Your practice sets its own radiology service fees. Plumara charges no platform fee on clinical payments; payment processor charges are separate.</p>
        </div>
        <div className="plumara-pricing__plans">
          {PUBLIC_SUBSCRIPTION_PLANS.map(plan => <div className="plumara-pricing__card" key={plan.caseLimit}>
            <h3>Up to {plan.caseLimit} cases per month</h3>
            <p className="plumara-pricing__price"><strong>$<span>{plan.monthlyRate}</span></strong><span>/ month</span></p>
            <p className="plumara-pricing__terms">Paid in advance. Upgrade when you need more cases. No long-term commitment.</p>
          </div>)}
        </div>
      </section>

      {testimonials}

      <section className="plumara-section plumara-container plumara-faq" aria-labelledby="faq-heading"><div><p className="plumara-eyebrow">A FEW THINGS TO KNOW</p><h2 id="faq-heading">Glad you asked.</h2></div><div className="plumara-faq__items">{landingFaq(availabilityAnswer, publicFaq).map(item => <details key={item.question}><summary>{item.question}<span className="plumara-faq__plus" aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></section>

      {publicWorkflowContent}
    </main>

    {footer ?? <footer className="plumara-footer plumara-container"><div className="plumara-footer__top"><div><Link className="plumara-home" to="/" aria-label="Plumara home"><PlumaraBrand /></Link><p>Radiology, connected.<br />Built around your practice.</p><p>{PRODUCT_ATTRIBUTION}</p></div><nav aria-label="Footer navigation"><div><span>Explore</span><a href="#platform">Platform</a><a href="#how-it-works">How it works</a><a href="#pricing">Pricing</a></div><div><span>Connect</span>{footerExtra}<Link to="/trust">Trust & privacy</Link></div></nav></div><div className="plumara-footer__bottom"><span>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</span><span>Designed for the way you work.</span></div></footer>}
  </div>;
}
