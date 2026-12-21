import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import "./a11y.css";

/**
 * Marks the element that names the current view.
 *
 * The announcer finds this when it appears, focuses it, reads its text into
 * the live region and puts it in the document title. A view that renders a
 * plain `<h1>` instead still *looks* right and silently loses all three, so
 * this exists to make the correct thing the easy thing.
 *
 * `tabIndex={-1}` makes it focusable programmatically without adding a tab
 * stop of its own — a keyboard user should never have to tab *through* the
 * heading they were just placed on.
 */
export const ROUTE_HEADING_ATTRIBUTE = "data-route-heading";

/**
 * Overrides what the heading contributes to `document.title`.
 *
 * The two destinations have very different privacy properties, and until this
 * existed they shared one string.
 *
 * The live-region announcement is ephemeral — spoken once, never written down.
 * `document.title` is not: the browser writes it into the history entry, the
 * on-disk session-restore file, the window and tab title, and the tab-overview
 * thumbnail. All of that is outside "PostgreSQL and S3 only" (ADR-0007), and
 * none of it is reachable by the privacy mask, which is a CSS filter over
 * `data-phi` elements and cannot touch a string the browser has already taken.
 *
 * Every heading in Phase 0 is a static literal, so nothing leaks today. But
 * `PageHeading` is the mechanism every 2.x clinical screen inherits, and the
 * first `<h1>` that reads a patient name would leak it to disk with no code
 * change here and no test failing. So the contract is stated now, while it
 * costs nothing:
 *
 * **Every heading must pass a reviewed, PHI-free `documentTitle`.** Making the
 * property optional would turn the first omitted override on a clinical screen
 * into a persistent leak with no compiler error.
 *
 * ```tsx
 * <PageHeading documentTitle="Study">{patient.name}</PageHeading>
 * ```
 */
export const ROUTE_TITLE_ATTRIBUTE = "data-route-title";

/**
 * The closed set of strings the browser may persist as a route title.
 *
 * A required `string` prop catches omission but still accepts
 * `documentTitle={patient.name}`. A literal union makes adding a title a
 * deliberate edit at this privacy boundary and refuses runtime strings at
 * compile time. Keep entries generic; visible headings remain unconstrained.
 */
export const PHI_FREE_DOCUMENT_TITLES = [
  "Practice invitation",
  "Practice application",
  "Operator Access",
  "Product Activity",
  "Safety Obligations",
  "Reset your password",
  "Password reset",
  "Page not found",
  "Something went wrong",
  "Temporarily unavailable",
  "Connection interrupted",
  "The service took too long",
  "Set Up Sign-In Verification",
  "Try Plumara",
  "Radiology, connected",
  "Account ready",
  "Imaging centers",
  "Retention",
  "Upload Devices",
  "Export guides",
  "Agreements",
  "Customer agreements",
  "Application declined",
  // 1.5d. The console's two screens, and the closed union is doing its whole
  // job here for the first time: both list customers by name, and a practice
  // name is never a document title. Confirming that a named practice holds an
  // Plumara account discloses a business relationship (ADR-0012) — and a title is
  // the one string the browser writes into history, the session-restore file
  // and the tab thumbnail, where neither the privacy mask nor a sign-out can
  // reach it. So these are the category, never the row.
  "Applications",
  // 1.5e. The practice's own trail, for its owner and for a break-glass
  // engineer. Generic like every entry here, and for the sharper reason: this
  // one is reached inside a named practice, and a title naming it would put
  // "who holds a Plumara account" into history and session restore where the
  // privacy mask cannot reach it.
  "Audit Trail",
  "Billing",
  "Branding",
  "Check Your Email",
  "Make a Referral",
  "Referral Updates",
  "Case History",
  "Choose a Workspace",
  "Create your account",
  "Finish signing up",
  // 1.4e. Generic on purpose, like every entry here — though for once nothing
  // on either screen could be PHI at all: a licensure rule is public law and a
  // practice's enforcement posture is its own. The union stays closed anyway,
  // because the value of a closed boundary is that it is closed.
  "Licensure Matrix",
  "Licensure Policy",
  "Intake Review",
  "Invoices",
  "No Workspace Yet",
  "Payments",
  "Pricing",
  "Pending review",
  "Plumara Administration",
  // 4.3d. Two screens under one title, as **Turnaround** is: the reading
  // practice's own critical-results timeliness and one referring practice's
  // own are the same subject from the two ends of it, and a title that named
  // the practice would put a business relationship into history and session
  // restore. Nothing on either screen is a case, so the title names the
  // category of screen and never a row.
  "Critical Results",
  "Findings Awaiting Acknowledgment",
  "Practice approved",
  // 1.5d. The register. See "Applications" above for why it names no practice.
  "Practices",
  "Accounts",
  "Account detail",
  "Payment issues",
  "Operations",
  "Payment timeline",
  "Referring practice",
  "Referring Practices",
  // 4.5. One final report at its own address. The category, never the row: a
  // report is a patient's, and a title is the one string the browser writes
  // into history, session restore and the tab thumbnail, where neither the
  // privacy mask nor a sign-out reaches it.
  "Report",
  "Report Draft",
  "Report Templates",
  "Settings",
  "Provider Settings",
  "Referrer Settings",
  "Sign In",
  // 4.1d. The practice's calendar and tier targets. Nothing on the screen is
  // PHI — a time zone, opening hours and six integers — and the union stays
  // closed because the value of a closed boundary is that it is closed.
  "SLA Targets",
  "Something Went Wrong",
  "Study",
  // 1.5e. Two screens under one title, deliberately: the console's grant and
  // revocation worklist, and the landing a break-glass engineer reaches inside a
  // customer's workspace. They are the same subject from the two ends of it, and
  // neither may name the practice — see "Applications".
  "Support Access",
  // 4.2b. Two screens under one title, for the same reason: the reading
  // practice's own turnaround and one referring practice's own are the same
  // subject from the two ends of it, and a title that named the practice would
  // put a business relationship into history and session restore.
  "Turnaround",
  "Trust and Privacy",
  "Two-factor authentication",
  // 1.5e. What every practice is consuming. Nothing on that screen is a
  // practice's identity to leak into a title, but the union stays closed
  // because the value of a closed boundary is that it is closed.
  "Usage",
  "Worklist",
  "Practice dashboard",
  // 1.2e. Generic on purpose, like every entry here: the screen it names is
  // a clinician's own record, and a title is the one string a browser keeps.
  "Your Credentials",
  "Your Referrals",
  "Export Records",
  "Contract Deadlines",
] as const;

export type PhiFreeDocumentTitle = (typeof PHI_FREE_DOCUMENT_TITLES)[number];

export function PageHeading({
  children,
  documentTitle,
}: {
  children: ReactNode;
  /** A PHI-free stand-in for the browser title. See {@link ROUTE_TITLE_ATTRIBUTE}. */
  documentTitle: PhiFreeDocumentTitle;
}) {
  return (
    <h1
      className="plumara-page-heading"
      tabIndex={-1}
      {...{ [ROUTE_HEADING_ATTRIBUTE]: "" }}
      {...{ [ROUTE_TITLE_ATTRIBUTE]: documentTitle }}
    >
      {children}
    </h1>
  );
}

/** The product name, appended to every title. */
const PRODUCT = "Plumara";

function headingElement(): HTMLElement | null {
  return document.querySelector<HTMLElement>(`[${ROUTE_HEADING_ATTRIBUTE}]`);
}

/** What the browser writes down. Never fall back to visible heading text. */
function currentTitle(heading: HTMLElement): string {
  const override = heading.getAttribute(ROUTE_TITLE_ATTRIBUTE);
  return override?.trim() ?? "";
}

/**
 * What a single-page application has to do by hand, because the browser no
 * longer does it.
 *
 * On a real page load the browser tells assistive technology the document
 * changed: focus resets, the title is announced, and the user knows they
 * arrived somewhere. `history.pushState` does none of that. Swap the view
 * without this and a screen-reader user is left with focus on a link that no
 * longer exists, in a document they were never told had changed — and nothing
 * on screen looks wrong, which is why it survives visual review.
 *
 * **Driven by the heading appearing, not by the URL changing.** That
 * distinction is the whole correctness of this component. Routes here resolve
 * a session before they can render, so a navigation commonly goes
 * `/login` → loading (no heading) → `/login` → the sign-in form, all under one
 * pathname. Keyed on the pathname, the contract would run against the loading
 * fallback — title set to bare "Plumara", nothing focused, "Page changed"
 * announced — and then never run again for the view that actually arrived. So
 * this watches the DOM for the heading instead, and acts when the *view*
 * commits.
 */
export function RouteAnnouncer() {
  const [announcement, setAnnouncement] = useState("");
  /**
   * The heading node and text last acted on. Node identity matters: separate
   * routes may intentionally share a heading such as "Settings", and must
   * still receive the focus and announcement that a navigation requires.
   * Text matters too because a route may reuse its heading node while data
   * resolves in place.
   */
  const announced = useRef<{ element: HTMLElement; text: string } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const settle = () => {
      const heading = headingElement();
      const title = heading?.textContent.trim() ?? "";

      // No heading yet: a loading fallback, or a view still resolving. Doing
      // nothing is the point — announcing here is what would burn the
      // announcement on a spinner.
      if (title === "") {
        return;
      }
      if (heading === null) {
        return;
      }
      if (heading === announced.current?.element && title === announced.current.text) {
        return;
      }

      const first = announced.current === null;
      announced.current = { element: heading, text: title };
      // Deliberately not `title`: what the browser writes to disk is the
      // override when a view supplies one. See ROUTE_TITLE_ATTRIBUTE.
      const written = currentTitle(heading);
      document.title = written === "" ? PRODUCT : `${written} — ${PRODUCT}`;

      // The first view is not a navigation: the browser has already announced
      // the document, and moving focus would drag the user away from the top
      // of a page they just asked for.
      if (first) {
        return;
      }

      heading.focus();

      // Cleared first, then set on the next tick. A live region whose text
      // does not *change* is not re-announced, so moving between two views
      // that share a heading would otherwise be silent.
      setAnnouncement("");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        setAnnouncement(`${title}. Page changed.`);
      }, 50);
    };

    settle();

    // Batched into a frame: a subtree observer on the document fires often
    // during a render, and the work only needs doing once per commit.
    let queued = 0;
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(queued);
      queued = requestAnimationFrame(settle);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(queued);
      window.clearTimeout(timer.current);
    };
  }, []);

  return (
    // Mounted for the lifetime of the application, and empty most of the time.
    // A live region inserted with its message already inside is usually not
    // announced at all — the same rule as 0.8a's ToastRegion.
    //
    // `data-route-announcer` is the hook a test asserting *the route was
    // announced* locates it by (4.4c). It carries no accessible name on
    // purpose — a name here would be read aloud before every announcement —
    // and it is not the only `role="status"` on a page: a screen with a
    // pending query has one too, so a page-wide role locator is strict-mode
    // ambiguous and, worse, could match the wrong region and pass vacuously.
    // The same lesson as the privacy mask's permanent `role="alert"`
    // (CLAUDE.md, 0.8).
    <div
      className="plumara-visually-hidden"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      data-route-announcer=""
    >
      {announcement}
    </div>
  );
}

/**
 * The first focusable thing on every page.
 *
 * Three shells with a persistent navigation region means a keyboard user
 * otherwise tabs through the same chrome before reaching content, on every
 * view. Visible only when focused, which is why it is moved off-screen rather
 * than hidden — a hidden element cannot receive focus at all.
 */
export function SkipLink({ targetId }: { targetId: string }) {
  return (
    <a className="plumara-skip-link" href={`#${targetId}`}>
      Skip to main content
    </a>
  );
}
