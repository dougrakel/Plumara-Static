import { createContext, useContext, useId } from "react";
import type { ReactNode } from "react";

import "./a11y.css";
import "./FormField.css";

/**
 * What a field tells the control inside it.
 *
 * This is the mechanism that makes `Input` and `Select` accessible by
 * construction rather than by remembering: the ids are generated here, and the
 * control reads them out of context instead of the caller wiring `htmlFor`,
 * `aria-describedby` and `aria-invalid` correctly at every call site. Wiring
 * done once is wiring that cannot be forgotten at the twentieth form.
 */
export interface FieldContextValue {
  readonly controlId: string;
  /** Space-separated ids of the hint and error, or undefined when neither exists. */
  readonly describedBy: string | undefined;
  readonly invalid: boolean;
  readonly required: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

/** The field wrapping the current control, or null when there is none. */
export function useFieldContext(): FieldContextValue | null {
  return useContext(FieldContext);
}

export interface FormFieldProps {
  /** The visible label. Required — there is no unlabelled variant on purpose. */
  label: ReactNode;
  /** Guidance shown under the control and referenced by `aria-describedby`. */
  hint?: ReactNode;
  /**
   * The validation message. Its presence is what marks the control invalid, so
   * the visible state and the announced state cannot disagree.
   */
  error?: ReactNode;
  required?: boolean;
  /**
   * The id the control will carry. Generated when omitted.
   *
   * Set it **here**, never on the control. The label's `for` and the control's
   * `id` have to be the same string, and this is the only component that can
   * write both — a control that renamed itself would leave the label pointing
   * at nothing, which costs it its accessible name and stops the label
   * focusing it. `useControlAttributes` therefore ignores an `id` passed to an
   * `Input` or `Select` inside a field, and says so in development.
   */
  controlId?: string;
  children: ReactNode;
}

/**
 * Whether a `ReactNode` will actually put something on screen.
 *
 * `error={condition ? "…" : null}` is the natural way to write a conditional
 * message, and `null` renders nothing — so treating it as "an error is
 * present" would mark the control `aria-invalid`, point `aria-describedby` at
 * an empty paragraph, and announce an empty alert. Checking `!== undefined`
 * alone gets this wrong for every falsy node React declines to render.
 *
 * Arrays are checked through, because `error={errors.map(…)}` is how a field
 * with several messages gets written and it yields `[]` when there are none —
 * an empty array is truthy, so the naive check called that an error and
 * announced nothing, loudly.
 */
function renders(node: ReactNode): boolean {
  if (Array.isArray(node)) {
    return node.some((child: ReactNode) => renders(child));
  }
  return node !== undefined && node !== null && node !== false && node !== true && node !== "";
}

/**
 * Label, control, hint and error, wired together.
 *
 * A few decisions worth keeping:
 *
 * - The label is a real `<label for>`. That is what makes clicking the label
 *   focus the control, and what a screen reader reads on arrival. A `<div>`
 *   above the input looks identical and does neither.
 * - `error` drives `aria-invalid`. Two separate props would let a field look
 *   wrong and read fine.
 * - The error carries `role="alert"`, so a message that appears after a failed
 *   submit is announced rather than sitting there silently.
 * - "Required" is both the native attribute and a visible mark. The asterisk
 *   is `aria-hidden` because the native attribute is already announced, and
 *   without that the control reads as "required required".
 */
export function FormField({
  label,
  hint,
  error,
  required = false,
  controlId: providedControlId,
  children,
}: FormFieldProps) {
  const generatedId = useId();
  const controlId = providedControlId ?? `${generatedId}-control`;
  const hintId = `${generatedId}-hint`;
  const errorId = `${generatedId}-error`;

  const hasHint = renders(hint);
  const hasError = renders(error);

  const describedBy =
    [hasHint ? hintId : null, hasError ? errorId : null]
      .filter((id): id is string => id !== null)
      .join(" ") || undefined;

  const value: FieldContextValue = {
    controlId,
    describedBy,
    invalid: hasError,
    required,
  };

  return (
    <div className="plumara-field">
      <label className="plumara-field__label" htmlFor={controlId}>
        {label}
        {required ? (
          <span className="plumara-field__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      <FieldContext.Provider value={value}>{children}</FieldContext.Provider>

      {hasHint ? (
        <p className="plumara-field__hint" id={hintId}>
          {hint}
        </p>
      ) : null}

      {hasError ? (
        <p className="plumara-field__error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
