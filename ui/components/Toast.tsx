import type { ReactNode } from "react";

import "./a11y.css";
import "./Toast.css";

export type ToastTone = "info" | "success" | "warning" | "danger";

export interface ToastProps {
  tone?: ToastTone;
  title?: ReactNode;
  children: ReactNode;
  /** Renders a dismiss button when provided. */
  onDismiss?: () => void;
  /** Names the dismiss button. Defaults to a generic label. */
  dismissLabel?: string;
}

/**
 * One transient message.
 *
 * Presentational only — the announcement is `ToastRegion`'s job, and a `Toast`
 * rendered outside one is a box that no screen reader will ever mention.
 *
 * The tone tints it and prefixes a word ("Error", "Warning", …) that is read
 * out with the message, so the severity survives for a user who cannot see the
 * colour. WCAG 1.4.1, same rule as `Badge`.
 */
export function Toast({ tone = "info", title, children, onDismiss, dismissLabel }: ToastProps) {
  return (
    <div className="plumara-toast" data-tone={tone}>
      <div className="plumara-toast__body">
        <span className="plumara-visually-hidden">{TONE_PREFIX[tone]}</span>
        {title === undefined ? null : <p className="plumara-toast__title">{title}</p>}
        <div className="plumara-toast__message">{children}</div>
      </div>
      {onDismiss === undefined ? null : (
        <button
          type="button"
          className="plumara-toast__dismiss plumara-focusable"
          onClick={onDismiss}
          aria-label={dismissLabel ?? "Dismiss notification"}
        >
          {/* aria-hidden so the glyph is not read as "multiplication sign"
              alongside the real label above. */}
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}

const TONE_PREFIX: Record<ToastTone, string> = {
  info: "Information:",
  success: "Success:",
  warning: "Warning:",
  danger: "Error:",
};

export interface ToastMessage {
  readonly id: string;
  readonly tone: ToastTone;
  readonly title?: ReactNode;
  readonly message: ReactNode;
}

export interface ToastRegionProps {
  toasts: readonly ToastMessage[];
  onDismiss?: (id: string) => void;
  /** Names the region in a landmark list. */
  label?: string;
}

/**
 * The live region toasts are announced from.
 *
 * Three things here are load-bearing and none of them are obvious:
 *
 * 1. **Both regions are always in the DOM, even empty.** A live region is
 *    watched from the moment it is inserted; a region that arrives already
 *    containing its message is usually not announced at all. So the containers
 *    are permanent and only their contents change.
 * 2. **Two regions, not one.** Politeness is a property of the region, not the
 *    message. `role="status"` waits for a pause; `role="alert"` interrupts. A
 *    single region would either interrupt the user to say "Saved" or bury a
 *    failure behind whatever is being read.
 * 3. **Nothing auto-dismisses here.** WCAG 2.2.1 requires time limits be
 *    adjustable, and a screen-reader user can easily take longer to reach a
 *    toast than a timer allows. Removal is the caller's decision, so the
 *    policy lives with the surface that knows what the message was worth.
 */
export function ToastRegion({ toasts, onDismiss, label = "Notifications" }: ToastRegionProps) {
  const polite = toasts.filter((toast) => toast.tone === "info" || toast.tone === "success");
  const assertive = toasts.filter((toast) => toast.tone === "warning" || toast.tone === "danger");

  const render = (message: ToastMessage) => (
    <Toast
      key={message.id}
      tone={message.tone}
      {...(message.title === undefined ? {} : { title: message.title })}
      {...(onDismiss === undefined
        ? {}
        : {
            onDismiss: () => {
              onDismiss(message.id);
            },
          })}
    >
      {message.message}
    </Toast>
  );

  return (
    // role="region" is what makes the label mean anything. A bare <div> has a
    // generic role, and a generic role cannot carry an accessible name — the
    // aria-label would be dropped on the floor and the "landmark" this claims
    // to be would not exist. With the role, it is a real landmark a user can
    // jump to and find out what is waiting there.
    <div className="plumara-toast-region" role="region" aria-label={label}>
      <div className="plumara-toast-region__stack" role="status" aria-live="polite">
        {polite.map(render)}
      </div>
      <div className="plumara-toast-region__stack" role="alert" aria-live="assertive">
        {assertive.map(render)}
      </div>
    </div>
  );
}
