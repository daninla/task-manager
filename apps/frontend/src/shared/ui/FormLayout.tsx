import type { FormEventHandler, ReactNode } from 'react';
import { useMessages } from '@/shared/i18n';
import { Button, ButtonLink } from './Button';
import { AlertIcon } from './icons';

interface FormLayoutProps {
  onSubmit: FormEventHandler<HTMLFormElement>;
  submitLabel: string;
  isSubmitting: boolean;
  cancelTo: string;
  /** Failure that does not belong to a single field. */
  error?: string;
  children: ReactNode;
}

export function FormLayout({
  onSubmit,
  submitLabel,
  isSubmitting,
  cancelTo,
  error,
  children,
}: FormLayoutProps) {
  const t = useMessages();
  return (
    <form onSubmit={onSubmit} className="flex max-w-2xl flex-col gap-6">
      {error && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2.5"
        >
          <AlertIcon className="shrink-0 text-danger" />
          {error}
        </p>
      )}
      {children}
      <div className="flex gap-2 border-t border-line pt-5">
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? t.common.saving : submitLabel}
        </Button>
        <ButtonLink to={cancelTo} variant="ghost">
          {t.common.cancel}
        </ButtonLink>
      </div>
    </form>
  );
}
