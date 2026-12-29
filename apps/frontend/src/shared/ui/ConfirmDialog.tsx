import { type ReactNode, useLayoutEffect, useId, useRef } from 'react';
import { describeError, useMessages } from '@/shared/i18n';
import { Button } from './Button';

interface ConfirmDialogProps {
  title: string;
  children: ReactNode;
  confirmLabel: string;
  isPending: boolean;
  error: Error | null;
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
  const t = useMessages();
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
      className="m-auto w-[calc(100%-2rem)] max-w-md animate-enter rounded-2xl border border-line bg-surface p-6 text-fg shadow-popover backdrop:bg-black/60"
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
      <h2 id={titleId} className="text-lg font-semibold tracking-tight">
        {title}
      </h2>
      <div id={descriptionId} className="mt-2 leading-relaxed text-muted [overflow-wrap:anywhere]">
        {children}
      </div>
      {error && (
        <p role="alert" className="mt-3 text-danger">
          {describeError(error, t)}
        </p>
      )}
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="ghost" autoFocus onClick={onClose} disabled={isPending}>
          {t.common.cancel}
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={isPending}>
          {isPending ? t.common.deleting : confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}
