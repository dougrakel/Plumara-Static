import type { InputHTMLAttributes, Ref } from "react";

import "./a11y.css";
import "./control.css";
import { useControlAttributes } from "./useControlAttributes";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>;
}

/**
 * A text input.
 *
 * Reads its id, `aria-describedby`, `aria-invalid` and `required` from the
 * `FormField` around it — see `useControlAttributes`. Used bare it still
 * renders, and complains in development that it has no accessible name.
 *
 * A native `<input>` and nothing else: the browser's own handling of
 * autofill, password managers, IME composition, mobile keyboards and
 * `type="email"` validation is not worth re-implementing, and every
 * re-implementation loses some of it.
 */
export function Input({ type = "text", className, ...rest }: InputProps) {
  const resolved = useControlAttributes("Input", rest);

  return (
    <input
      type={type}
      className={["plumara-control", "plumara-focusable", className].filter(Boolean).join(" ")}
      {...rest}
      {...resolved}
    />
  );
}
