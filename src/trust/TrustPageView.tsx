import type { ReactNode } from "react";
import type { MarketingLink } from "../marketing/navigation";

import { PageHeading, SkipLink } from "../app/RouteAnnouncer";
import { COMPANY_NAME, PRODUCT_ATTRIBUTION } from "../marketing/publicContact";
import { PlumaraBrand } from "../branding/PlumaraBrand";
import { MarketingHeader } from "../marketing/MarketingHeader";
import "./trust.css";

export function TrustPageView({ Link, navigation, header, footer, inquiryPrivacy, heroExtra }: { heroExtra?: ReactNode; inquiryPrivacy?: ReactNode; Link: MarketingLink; navigation?: ReactNode; header?: ReactNode; footer?: ReactNode }) {
  return (
    <div className="plumara-site plumara-trust">
      <SkipLink targetId="main" />
      {header ?? <MarketingHeader Link={Link} navigationExtra={navigation} />}
      <main id="main" tabIndex={-1}>
        <div className="plumara-container plumara-section plumara-trust__hero">
          <p className="plumara-eyebrow">HIPAA & PATIENT PRIVACY</p>
          <PageHeading documentTitle="Trust and Privacy">Trust and Privacy</PageHeading>
          <p className="plumara-hero__description">
            How Plumara is designed to protect patient information and support your
            practice’s privacy responsibilities in oral and maxillofacial radiology.
          </p>
          <p className="plumara-hero__note">{PRODUCT_ATTRIBUTION}</p>
          {heroExtra}
        </div>
        <div className="plumara-container plumara-trust__main">
          <p id="trust-scope">
            This page describes product safeguards and intended service use. It does not
            establish verification of a particular deployment, executed agreements,
            HIPAA compliance, or a completed SOC 2 examination. These require separate
            review and evidence for the services your practice uses.
          </p>
          <nav className="plumara-trust__contents" aria-label="On this page">
            <a href="#access">Access to Records</a>
            <a href="#encryption">Encryption</a>
            <a href="#audit">Audit and Data Handling</a>
            <a href="#providers">Service Providers</a>
            <a href="#agreements">HIPAA and Agreements</a>
            <a href="#responsibilities">Practice Responsibilities</a>
          </nav>

          {inquiryPrivacy}

          <section aria-labelledby="access">
            <h2 id="access" tabIndex={-1}>Access to Records</h2>
            <p>
              Access to patient information is limited to authorized people according to
              their role, practice, and involvement in a case. Safeguards help keep each
              practice’s information separate.
            </p>
            <p>
              Support access requires authorization and is recorded. Practices retain
              responsibility for managing their users and permissions.
            </p>
            <p>
              Account protections include required two-step sign-in verification for every human account, additional
              identity checks for sensitive actions, and session controls.
            </p>
          </section>

          <section aria-labelledby="encryption">
            <h2 id="encryption" tabIndex={-1}>Encryption</h2>
            <p>
              The product design requires encrypted storage and secure connections.
              Deployment settings and their operation require separate verification.
              Practices manage access to their devices and
              downloaded records.
            </p>
          </section>

          <section aria-labelledby="audit">
            <h2 id="audit" tabIndex={-1}>Audit and Data Handling</h2>
            <p>
              Access to and changes to patient records are recorded for accountability.
              Audit information is available to authorized practice administrators.
            </p>
            <p>
              Clinical content is kept within protected record storage. Routine notifications
              use links to the service without patient names, findings, or report attachments.
              Payment processing does not include clinical content.
            </p>
            <p>
              Practices remain responsible for protecting their devices, downloaded files,
              and any information shared outside the platform.
            </p>
            <p>
              This public page does not access patient records or use advertising trackers.
              The reference links below are optional visits to other websites.
            </p>
          </section>

          <section aria-labelledby="providers">
            <h2 id="providers" tabIndex={-1}>Service Providers</h2>
            <dl className="plumara-trust__providers">
              <dt>Amazon Web Services (AWS)</dt>
              <dd>
                Intended cloud hosting, protected storage, and supporting services.
              </dd>
              <dt>Stripe</dt>
              <dd>
                Intended subscription and payment processing where separately enabled.
                Patient records, images, and report text are excluded.
              </dd>
            </dl>
            <p>
              Optional transcription and report assistance are disabled by default.
              When enabled, they can send audio or selected report content to external
              processing services. Use requires separate review of applicable agreements,
              retention practices, permitted processing, and your practice’s choices; availability is not
              evidence that this review has occurred.
            </p>
            <p>
              Learn more about service scope and data handling in the{" "}
              <a href="https://aws.amazon.com/compliance/hipaa-eligible-services-reference/" rel="noreferrer">
                AWS HIPAA-eligible services reference
              </a>.
            </p>
          </section>

          <section aria-labelledby="agreements">
            <h2 id="agreements" tabIndex={-1}>HIPAA and Agreements</h2>
            <p><Link to="/agreements">Read about the customer BAA, subscription terms, and data transition.</Link></p>
            <p>
              Business associate agreements (BAAs) define responsibilities for handling
              patient information. Risk management and operational safeguards support
              those responsibilities.
              See{" "}
              <a href="https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html" rel="noreferrer">
                HHS guidance on HIPAA and cloud computing
              </a>.
            </p>
            <p>
              Pluma Solutions LLC provides Plumara as a medium for preparing and delivering reports. The reading
              professional and their practice are responsible for report content and clinical
              decisions. Your practice’s agreements identify the applicable services and
              data-handling responsibilities.
            </p>
          </section>

          <section aria-labelledby="responsibilities">
            <h2 id="responsibilities" tabIndex={-1}>Practice Responsibilities</h2>
            <p>Keep your team’s clinical workflow and patient information protected:</p>
            <ul>
              <li>Use individual accounts and keep team roles and permissions current.</li>
              <li>
                Protect practice devices and downloaded records, and maintain your own
                clinical continuity arrangements.
              </li>
              <li>
                Review and sign report content, verify recipients, and follow up on urgent
                findings through appropriate clinician communication.
              </li>
              <li>
                Use the secure portal for patient information. Keep clinical content out of
                ordinary email and payment descriptions.
              </li>
            </ul>
          </section>
        </div>
      </main>
      {footer ?? <footer className="plumara-footer plumara-container">
        <div className="plumara-footer__top">
          <div><Link className="plumara-home" to="/" aria-label="Plumara home"><PlumaraBrand /></Link><p>{PRODUCT_ATTRIBUTION}</p></div>
          <nav aria-label="Footer navigation"><div><span>Explore</span><Link to="/">Plumara home</Link><Link to="/agreements">Customer agreements</Link></div></nav>
        </div>
        <div className="plumara-footer__bottom"><span>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</span><span>Radiology, connected.</span></div>
      </footer>}
    </div>
  );
}
