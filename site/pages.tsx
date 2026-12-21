import { PublicFooter } from "./PublicFooter";
import { PublicAgreements } from "../src/legal/PublicAgreements";
import { MarketingHeader } from "../src/marketing/MarketingHeader";
import type { MarketingLink } from "../src/marketing/navigation";
import { LandingPageView, MarketingArrow } from "../src/marketing/LandingPageView";
import { DEMO_URL } from "../src/marketing/demo";
import { TrustPageView } from "../src/trust/TrustPageView";
import { PlumaraBrand } from "../src/branding/PlumaraBrand";
import { PageHeading, SkipLink } from "../src/app/RouteAnnouncer";
import "@plumara/ui/tokens.css";
import "./coming-soon.css";
import { BrandedErrorPage, type ErrorStatus } from "../src/branding/BrandedErrorPage";
import { FounderProfile, Testimonials, ThirdPartyProof, UsageProof, WorkflowScreenshots, worklistScreenshot } from "./audit-proof";
import { WorkflowLinks } from "./workflow-pages";
import { siteUrl } from "../src/siteUrl";

const PublicLink: MarketingLink = ({ to, ...props }) => <a href={siteUrl(to === "/" ? "/" : `${to}/`)} {...props} />;

export function HomePage() {
  return <div>
    <LandingPageView Link={PublicLink}
    publicWorkflowContent={<WorkflowLinks />} publicFaq
    testimonials={<Testimonials />} usageProof={<UsageProof />}
    heroPreview={worklistScreenshot} platformScreenshots={<WorkflowScreenshots />}
    navigationExtra={<a className="plumara-button plumara-button--small" href={siteUrl("/coming-soon/")}>Portal sign in <MarketingArrow /></a>}
    footer={<PublicFooter />} />
  </div>;
}

export function PublicTrustPage() {
  return <TrustPageView heroExtra={<FounderProfile />} inquiryPrivacy={<ThirdPartyProof />} footer={<PublicFooter />} Link={PublicLink} navigation={<a className="plumara-button plumara-button--small" href={siteUrl("/coming-soon/")}>Portal sign in <MarketingArrow /></a>} />;
}

function PublicErrorPage({ status }: { status: ErrorStatus }) {
  return <BrandedErrorPage status={status} header={<MarketingHeader />} footer={<PublicFooter />}
    actions={<>
      {status !== 404 && <a className="plumara-button" href="">Try again <MarketingArrow /></a>}
      <a className={status === 404 ? "plumara-button" : "plumara-text-link"} href={siteUrl("/")}>Back to Plumara home <MarketingArrow /></a>
      {status === 404 && <a className="plumara-text-link" href={siteUrl("/radiology-workflow/")}>Explore the workflow <MarketingArrow /></a>}
    </>}
    links={<><a href={siteUrl("/#pricing")}>Software plans</a><a href={DEMO_URL}>Interactive demo</a></>} />;
}

export const NotFoundPage = () => <PublicErrorPage status={404} />;

export function ComingSoonPage() {
  return <div className="plumara-site">
    <SkipLink targetId="main" />
    <MarketingHeader />
    <main id="main" tabIndex={-1}>
      <section className="plumara-hero plumara-container plumara-coming-soon" aria-labelledby="coming-soon-heading">
        <div className="plumara-hero__copy">
          <p className="plumara-eyebrow"><span className="plumara-eyebrow__line" />THE PLUMARA PRACTICE PORTAL</p>
          <PageHeading documentTitle="Radiology, connected"><span id="coming-soon-heading">Your practice portal.<br /><em>Built around you.</em></span></PageHeading>
          <p className="plumara-hero__description">Plumara is an oral radiology case management system for oral radiologists. Receive cases, organize your worklist, send reports, and manage payment in one intuitive portal. Use your practice’s secure portal for case work and patient information.</p>
          <div className="plumara-actions"><a className="plumara-button" href={siteUrl("/")}>Return to Plumara home <span aria-hidden="true">←</span></a><a className="plumara-text-link" href={DEMO_URL}>Try the interactive demo <span aria-hidden="true">→</span></a></div>
          <p className="plumara-hero__note"><span className="plumara-status-dot" />Your practice. Your portal. Your workflow.</p>
        </div>
        <div className="plumara-hero__visual" aria-hidden="true">
          <div className="plumara-orbit"><span /><span /><span /></div>
          <div className="plumara-coming-soon__card">
            <div className="plumara-coming-soon__card-top"><PlumaraBrand /><span className="plumara-coming-soon__pill">Practice portal</span></div>
            <div className="plumara-coming-soon__symbol"><img src={siteUrl("/brand/plumara-logo-256.png")} width="80" height="80" alt="" /></div>
            <p className="plumara-eyebrow">RADIOLOGY, CONNECTED</p>
            <h2>A little more clarity.<br /><em>Every day.</em></h2>
            <p>Built around your practice.<br />And the people behind it.</p>
            <div className="plumara-coming-soon__lines"><span /><span /><span /></div>
          </div>
        </div>
      </section>
    </main>
    <PublicFooter />
  </div>;
}

export function PublicAgreementsPage() {
  return <PublicAgreements footer={<PublicFooter />} />;
}
