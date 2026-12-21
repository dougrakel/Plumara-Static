import type { ReactNode } from "react";
import { PageHeading, SkipLink } from "../app/RouteAnnouncer";
import "../marketing/landing.css";
import "./error-page.css";

const errors = {
  404: {
    label: "PAGE NOT FOUND", title: "Page not found",
    heading: <>A different path.<br /><em>Let’s get you home.</em></>,
    description: "We couldn’t find the page you were looking for. It may have moved, or the address may have a typo.",
  },
  500: {
    label: "SOMETHING WENT WRONG", title: "Something went wrong",
    heading: <>A small interruption.<br /><em>Let’s try that again.</em></>,
    description: "An unexpected error interrupted this page. Please try again in a moment. If the problem continues, contact us for help.",
  },
  502: {
    label: "CONNECTION INTERRUPTED", title: "Connection interrupted",
    heading: <>A connection interrupted.<br /><em>Let’s reconnect.</em></>,
    description: "We couldn’t connect to the service. Please try again in a moment, or return to the home page.",
  },
  503: {
    label: "TEMPORARILY UNAVAILABLE", title: "Temporarily unavailable",
    heading: <>A moment to reconnect.<br /><em>Try again shortly.</em></>,
    description: "The service is temporarily unavailable. Please try again shortly, or return to the home page.",
  },
  504: {
    label: "THE SERVICE TOOK TOO LONG", title: "The service took too long",
    heading: <>A little longer than expected.<br /><em>Let’s give it another moment.</em></>,
    description: "The service didn’t respond in time. Please try again shortly, or return to the home page.",
  },
} as const;

export type ErrorStatus = keyof typeof errors;

/** Public-safe copy only: no requested URL, account name or exception detail. */
export function BrandedErrorPage({ status, header, footer, actions, links }: {
  status: ErrorStatus;
  header: ReactNode;
  footer?: ReactNode;
  actions: ReactNode;
  links?: ReactNode;
}) {
  const error = errors[status];
  return <div className="plumara-site plumara-not-found">
    <SkipLink targetId="main" />
    {header}
    <main id="main" tabIndex={-1}>
      <section className="plumara-container plumara-not-found__content" aria-labelledby="error-heading">
        <div className="plumara-not-found__copy">
          <p className="plumara-eyebrow"><span className="plumara-eyebrow__line" />{status} · {error.label}</p>
          <PageHeading documentTitle={error.title}><span id="error-heading">{error.heading}</span></PageHeading>
          <p className="plumara-hero__description">{error.description}</p>
          <div className="plumara-actions">{actions}</div>
          {links && <nav className="plumara-not-found__links" aria-label="Helpful links">{links}</nav>}
        </div>
        <div className="plumara-not-found__art" aria-hidden="true">
          <span className="plumara-not-found__number">{status}</span>
          <p className="plumara-eyebrow">RADIOLOGY, CONNECTED</p>
        </div>
      </section>
    </main>
    {footer}
  </div>;
}
