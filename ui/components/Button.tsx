import type { ButtonHTMLAttributes, Ref } from "react";

import "./a11y.css";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
export type ButtonSize = "sm" | "md";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * A button.
 *
 * `type` defaults to `"button"`, not the HTML default of `"submit"`. Inside a
 * form, an unmarked button submits it — so a "Show details" toggle next to a
 * form silently posts it, and on a PHI-bearing form that is a write nobody
 * asked for. Callers that want submission say so.
 *
 * Always a real `<button>`. A styled `<div>` gets none of Enter/Space, none of
 * the focus order, and no role, and every attempt to add those back by hand is
 * a worse copy of what the element already does.
 */
export function Button({
  variant = "secondary",
  size = "md",
  type = "button",
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      data-variant={variant}
      data-size={size}
      className={["plumara-ui-button", "plumara-focusable", className].filter(Boolean).join(" ")}
      {...rest}
    />
  );
}
