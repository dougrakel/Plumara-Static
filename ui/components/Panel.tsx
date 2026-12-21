import type { HTMLAttributes, ReactNode } from "react";

import "./Panel.css";

export type PanelSurface = "default" | "raised" | "sunken";

export interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  surface?: PanelSurface;
  /** Render as `<article>`/`<section>` when the panel is a landmark, not a box. */
  as?: "div" | "article" | "section";
  children: ReactNode;
}

/**
 * A bordered box on a surface — the worklist case card, generalised.
 *
 * The worklist is the reference screen for the rest of the product, so its
 * chrome is what this component is: a one-pixel border, `radius-md`, a grid
 * with `space-3` between rows, and `space-4` of padding. Forty-six rules across
 * twenty stylesheets were already approximating it, disagreeing mostly on
 * padding and on whether they set a background at all.
 *
 * `surface` is the depth, not the meaning: `sunken` is the well a set of panels
 * sits in (the worklist's status columns), `raised` is a panel that floats
 * above the page (the sign-in card). A panel that carries a *status* is a
 * `Notice`, not a toned Panel — the tinted box and the bordered box are
 * different components on purpose, because a caller reaching for a "danger
 * panel" wants prose in a tint, and this is a container for anything.
 *
 * `min-width: 0` is load-bearing: a grid child defaults to `min-content` width,
 * so a long unbroken string — an object key, a SHA-256 — would otherwise widen
 * the panel past its column instead of wrapping inside it.
 */
export function Panel({
  surface = "default",
  as: Element = "div",
  className,
  children,
  ...rest
}: PanelProps) {
  return (
    <Element
      data-surface={surface}
      className={["plumara-ui-panel", className].filter(Boolean).join(" ")}
      {...rest}
    >
      {children}
    </Element>
  );
}

export interface PanelHeaderProps extends HTMLAttributes<HTMLElement> {
  /** The right-hand slot — a count badge, a tier badge, an action. */
  aside?: ReactNode;
  children: ReactNode;
}

/**
 * A panel's title row: name on the left, one small thing on the right.
 *
 * `align-items: flex-start` rather than `center` because the right-hand slot is
 * usually a Badge and the left is usually a heading that may wrap to two lines;
 * centred, the badge drifts to the middle of the wrapped title.
 */
export function PanelHeader({ aside, className, children, ...rest }: PanelHeaderProps) {
  return (
    <header className={["plumara-ui-panel__header", className].filter(Boolean).join(" ")} {...rest}>
      <div className="plumara-ui-panel__heading">{children}</div>
      {aside === undefined ? null : <div className="plumara-ui-panel__aside">{aside}</div>}
    </header>
  );
}

export interface PanelFooterProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

/**
 * A trailing section separated by a rule — the worklist case's timeline.
 *
 * The rule is a border on the footer rather than a `<hr>` so it cannot be
 * announced as a separator by a screen reader: it divides the panel visually,
 * and there is already a heading doing the structural work.
 */
export function PanelFooter({ className, children, ...rest }: PanelFooterProps) {
  return (
    <footer className={["plumara-ui-panel__footer", className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </footer>
  );
}
