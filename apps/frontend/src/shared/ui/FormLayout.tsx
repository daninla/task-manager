import type { FormEventHandler, ReactNode } from 'react';
import { Link } from 'react-router';
import { buttonClass } from './button-styles';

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
  return (
    <form onSubmit={onSubmit} className="flex max-w-xl flex-col gap-5">
      {error && (
        <p role="alert" className="rounded-md border border-danger/40 bg-danger/10 px-3 py-2">
          {error}
        </p>
      )}
      {children}
      <div className="flex gap-2 pt-1">
        <button type="submit" className={buttonClass.primary} disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : submitLabel}
        </button>
        <Link to={cancelTo} className={buttonClass.secondary}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
