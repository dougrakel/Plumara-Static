import type { HTMLAttributes, ReactNode } from "react";

import "./Badge.css";

export type BadgeTone = "neutral" | "accent" | "success" | "warning" | "danger";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  children: ReactNode;
}

/**
 * A short status label.
 *
 * The tone tints it; the text carries the meaning. WCAG 1.4.1 is the rule —
 * colour may not be the only way information is conveyed — and it is not an
 * abstract one here: a red badge and a green badge are the same badge to a
 * reader with deuteranopia, and "Verified" versus "Infected" on an upload is
 * not a distinction to leave to a hue.
 *
 * So `children` is required and there is deliberately no icon-only mode.
 */
export function Badge({ tone = "neutral", className, children, ...rest }: BadgeProps) {
  return (
    <span
      data-tone={tone}
      className={["plumara-badge", className].filter(Boolean).join(" ")}
      {...rest}
    >
      {children}
    </span>
  );
}
