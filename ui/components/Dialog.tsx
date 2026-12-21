import { useEffect, useId, useRef } from "react";
import type { ReactNode, Ref } from "react";

import "./a11y.css";
import "./Dialog.css";

export interface DialogProps {
  open: boolean;
  /**
   * Called when the dialog has closed, including via Escape when dismissal
   * is enabled.
   *
   * The caller owns `open`, so this is where it gets set back to false. A
   * dialog that closes itself without telling the caller leaves React
   * believing it is still open, and the next `open={true}` is then a no-op.
   */
  onClose: () => void;
  /** The accessible name. Rendered as the dialog's heading. */
  title: ReactNode;
  children: ReactNode;
  /** Buttons, rendered in a row at the foot. */
  footer?: ReactNode;
  /** Dismiss on a backdrop click. The caller decides whether to discard edits. */
  closeOnBackdropClick?: boolean;
  /** Show a top-right X with this accessible label. */
  closeButtonLabel?: string;
  /** Keep a pending action visible until its outcome is known. */
  dismissible?: boolean;
  /** Optional focus target for details that arrive after opening. */
  titleRef?: Ref<HTMLHeadingElement>;
}

/**
 * A modal dialog.
 *
 * A native `<dialog>` opened with `showModal()`, which is doing far more work
 * than it looks: focus moves into the dialog and is trapped there, everything
 * behind it becomes inert (not merely unclickable — inert, so a screen reader
 * cannot wander into it), Escape closes it, focus returns to whatever opened
 * it, and it renders in the top layer so no `z-index` on the page can cover
 * it. Every hand-rolled modal is an attempt to re-implement that list, and the
 * usual result gets the first two right and the rest wrong.
 *
 * Two deliberate omissions:
 *
 * - **Backdrop dismissal is opt-in.** Most dialogs hold forms whose edits must
 *   survive a mis-aimed click. Lightweight filter popups can explicitly opt in.
 * - **No `role="alertdialog"` variant.** It changes how the whole dialog is
 *   announced and belongs to whichever surface actually needs an interruption,
 *   with a story that proves it.
 */
export function Dialog({ open, onClose, title, children, footer, closeOnBackdropClick = false, closeButtonLabel, dismissible = true, titleRef }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const backdropPress = useRef(false);
  const titleId = `${useId()}-title`;

  const outside = (node: HTMLDialogElement, x: number, y: number) => {
    const bounds = node.getBoundingClientRect();
    return x < bounds.left || x > bounds.right || y < bounds.top || y > bounds.bottom;
  };

  useEffect(() => {
    const node = ref.current;
    if (node === null) {
      return;
    }

    // Guarded both ways: calling showModal() on an already-open dialog throws
    // an InvalidStateError, and close() on a closed one fires a spurious
    // `close` event that would call onClose during an unrelated re-render.
    if (open && !node.open) {
      node.showModal();
    } else if (!open && node.open) {
      node.close();
    }
  }, [open]);

  useEffect(() => {
    const node = ref.current;
    if (node === null) {
      return;
    }

    // The `close` event covers every route out — Escape, form method="dialog",
    // and our own close() above — so the caller's state converges on the
    // platform's, rather than the other way round.
    const handleClose = () => {
      onClose();
    };
    node.addEventListener("close", handleClose);
    return () => {
      node.removeEventListener("close", handleClose);
    };
  }, [onClose]);

  return (
    <dialog ref={ref} className="plumara-dialog" aria-labelledby={titleId}
      onCancel={event => { if (!dismissible) event.preventDefault(); }}
      onPointerDown={event => {
        backdropPress.current = event.target === event.currentTarget
          && outside(event.currentTarget, event.clientX, event.clientY);
      }}
      onClick={event => {
        if (dismissible && closeOnBackdropClick && backdropPress.current && event.target === event.currentTarget
          && outside(event.currentTarget, event.clientX, event.clientY)) event.currentTarget.close();
        backdropPress.current = false;
      }}>
      <div className="plumara-dialog__body">
        <div className="plumara-dialog__header">
          <h2 className="plumara-dialog__title" id={titleId} ref={titleRef} tabIndex={-1}>
            {title}
          </h2>
          {closeButtonLabel === undefined ? null : <button type="button" className="plumara-dialog__close plumara-focusable" aria-label={closeButtonLabel} disabled={!dismissible} onClick={() => { ref.current?.close(); }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
              <path d="M6 6 18 18M18 6 6 18" />
            </svg>
          </button>}
        </div>
        <div className="plumara-dialog__content">{children}</div>
        {footer === undefined ? null : <div className="plumara-dialog__footer">{footer}</div>}
      </div>
    </dialog>
  );
}
