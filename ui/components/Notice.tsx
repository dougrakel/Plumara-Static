import type { HTMLAttributes, ReactNode } from "react";

import "./Notice.css";

export type NoticeTone = "info" | "success" | "warning" | "danger";

export interface NoticeProps extends HTMLAttributes<HTMLDivElement> {
  tone?: NoticeTone;
  /**
   * An optional heading above the body.
   *
   * Named `heading` rather than `title` because `title` on an HTMLElement is
   * the tooltip attribute, typed `string` — a ReactNode there is a type error,
   * and shadowing it would cost callers the real attribute.
   */
  heading?: ReactNode;
  children: ReactNode;
}

/**
 * A tinted block of prose: a refusal, a warning, a confirmation.
 *
 * This existed twenty-three times before it existed once. `audit__refused` and
 * `console__refused` were the same eight declarations in two files, as were
 * `audit__grant-note` and `console__bound`, and `shell__break-glass` and
 * `shell__agreements` were the same rule twice *within* one file. Every copy
 * was a place a token could be fixed and the others left behind.
 *
 * **The tone does not announce it.** There is deliberately no implicit
 * `role="alert"`: a refusal that appears in response to a submit needs one, a
 * standing warning that is part of the page does not, and a component that
 * guessed would either announce the break-glass banner on every render or stay
 * silent on a failure. Callers pass `role` — it reaches the element through
 * `...rest`.
 *
 * Colour is never the only signal (WCAG 1.4.1): the tint tells you a category
 * at a glance, and the words tell you which one. Each tone's pair is checked by
 * name in both themes — see PAIRS in `tokens.test.ts`.
 */
export function Notice({
  tone = "info",
  heading,
  className,
  children,
  ...rest
}: NoticeProps) {
  return (
    <div
      data-tone={tone}
      className={["plumara-notice", className].filter(Boolean).join(" ")}
      {...rest}
    >
      {heading === undefined ? null : <p className="plumara-notice__title">{heading}</p>}
      {children}
    </div>
  );
}
