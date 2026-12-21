import type { ReactNode } from "react";
import { PageHeading, SkipLink } from "../app/RouteAnnouncer";
import { MarketingHeader } from "../marketing/MarketingHeader";
import { AgreementReader } from "./AgreementReader";
import { PUBLIC_AGREEMENT_INFORMATION } from "./publicAgreementInformation";
import "../marketing/landing.css";
import "./legal.css";
import { siteUrl } from "../siteUrl";

/** Public information has no acceptance form and never resolves an account. */
export function PublicAgreements({ header, footer }: { header?: ReactNode; footer?: ReactNode }) {
  return <div className="plumara-site">
    <SkipLink targetId="main" />
    {header ?? <MarketingHeader />}
    <main id="main" tabIndex={-1} className="plumara-container plumara-agreements">
      <PageHeading documentTitle="Customer agreements">Customer agreements</PageHeading>
      <p>Plumara is provided by Pluma Solutions LLC, a Washington limited liability company.</p>
      <address>522 W Riverside Ave, Suite N, Spokane, WA 99201</address>
      <div className="plumara-agreements__status" role="note">
        <p><strong>Agreements for your practice</strong></p>
        <p>Learn about your customer BAA, software plan, and data transition terms.
          Use your authenticated practice account for customer details and agreement records.
          Your signed agreements govern your service.</p>
      </div>
      <p>The customer BAA concerns your practice and Plumara. Reading professionals and
        their practices remain responsible for clinical services and provider relationships.</p>
      <ul className="plumara-legal__list">{PUBLIC_AGREEMENT_INFORMATION.map(agreement => <li key={agreement.id}>
        <article className="plumara-legal__document">
          <h2>{agreement.title}</h2>
          <details className="plumara-legal__panel" name="customer-agreements">
            <summary>Read {agreement.title}</summary>
            <AgreementReader body={agreement.text} filename={agreement.file} />
          </details>
        </article>
      </li>)}</ul>
      <p>Your subscription terms and transition schedule cover cancellation and continued
        access to your practice’s records.</p>
    </main>
    {footer ?? <footer className="plumara-footer plumara-container"><a href={siteUrl("/")}>Plumara home</a></footer>}
  </div>;
}
