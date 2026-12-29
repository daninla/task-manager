import { type ReactNode, useLayoutEffect, useId, useRef } from 'react';
import { buttonClass } from './button-styles';

interface ConfirmDialogProps {
  title: string;
  children: ReactNode;
  confirmLabel: string;
  isPending: boolean;
  error?: string;
  onConfirm: () => void;
  onClose: () => void;
}

/** Mount to open. The native modal dialog traps focus, handles Escape and restores focus. */
export function ConfirmDialog({
  title,
  children,
  confirmLabel,
  isPending,
  error,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  // Layout effect: close() must run while the dialog is still in the document to restore focus.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      role="alertdialog"
      closedby={isPending ? 'none' : 'closerequest'}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border border-line bg-raised p-5 text-fg backdrop:bg-black/60"
      onCancel={(event) => {
        event.preventDefault();
        if (!isPending) onClose();
      }}
      onClose={() => {
        // Browsers let a repeated Escape close the dialog despite preventDefault() above, and
        // older ones do not support `closedby`.
        const dialog = ref.current;
        if (!dialog || dialog.open) return;
        if (isPending) dialog.showModal();
        else onClose();
      }}
    >
      <h2 id={titleId} className="text-base font-semibold">
        {title}
      </h2>
      <div id={descriptionId} className="mt-2 text-muted [overflow-wrap:anywhere]">
        {children}
      </div>
      {error && (
        <p role="alert" className="mt-3 text-danger">
          {error}
        </p>
      )}
      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          autoFocus
          className={buttonClass.secondary}
          onClick={onClose}
          disabled={isPending}
        >
          Cancel
        </button>
        <button
          type="button"
          className={buttonClass.danger}
          onClick={onConfirm}
          disabled={isPending}
        >
          {isPending ? 'Deleting…' : confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
