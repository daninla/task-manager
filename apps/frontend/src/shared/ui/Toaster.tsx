import { iconButtonClass } from './button-styles';
import { AlertIcon, CheckCircleIcon, CloseIcon } from './icons';
import { useToastStore } from './toast-store';

export function Toaster() {
  const { toasts, dismiss } = useToastStore();
  return (
    <div
      role="status"
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-20 flex flex-col items-end gap-2"
    >
      {toasts.map(({ id, kind, message }) => (
        <div
          key={id}
          className="pointer-events-auto flex max-w-sm items-center gap-2 rounded-lg border border-line bg-raised py-1.5 pr-1.5 pl-3 shadow-lg shadow-black/40"
        >
          {kind === 'success' ? (
            <CheckCircleIcon className="shrink-0 text-success" />
          ) : (
            <AlertIcon className="shrink-0 text-danger" />
          )}
          <p>{message}</p>
          <button
            type="button"
            className={iconButtonClass}
            aria-label="Dismiss notification"
            onClick={() => dismiss(id)}
          >
            <CloseIcon />
          </button>
        </div>
      ))}
    </div>
  );
}
