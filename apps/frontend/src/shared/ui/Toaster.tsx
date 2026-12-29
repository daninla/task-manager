import { useMessages } from '@/shared/i18n';
import { IconButton } from './Button';
import { AlertIcon, CheckCircleIcon, CloseIcon } from './icons';
import { useToastStore } from './toast-store';

export function Toaster() {
  const t = useMessages();
  const { toasts, dismiss } = useToastStore();
  return (
    <div
      role="status"
      aria-label={t.app.notifications}
      className="pointer-events-none fixed inset-x-4 bottom-4 z-20 flex flex-col items-end gap-2"
    >
      {toasts.map(({ id, kind, message }) => (
        <div
          key={id}
          className="pointer-events-auto flex max-w-sm items-center gap-2 animate-enter rounded-xl border border-line bg-raised py-1.5 pr-1.5 pl-3.5 shadow-popover"
        >
          {kind === 'success' ? (
            <CheckCircleIcon className="shrink-0 text-success" />
          ) : (
            <AlertIcon className="shrink-0 text-danger" />
          )}
          <p>{message}</p>
          <IconButton label={t.app.dismissNotification} onClick={() => dismiss(id)}>
            <CloseIcon />
          </IconButton>
        </div>
      ))}
    </div>
  );
}
