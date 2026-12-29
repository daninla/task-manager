import type { ReactNode } from 'react';
import { buttonClass } from './button-styles';

interface MessageProps {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  headingLevel?: 1 | 2;
}

export function Message({ title, children, action, headingLevel = 2 }: MessageProps) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-16 text-center">
      <Heading className="text-base font-semibold">{title}</Heading>
      {children && <p className="max-w-sm text-muted">{children}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

export function ErrorMessage({
  title,
  error,
  onRetry,
}: {
  title: string;
  error: Error;
  onRetry: () => void;
}) {
  return (
    <div role="alert">
      <Message
        title={title}
        action={
          <button type="button" className={buttonClass.secondary} onClick={onRetry}>
            Try again
          </button>
        }
      >
        {error.message}
      </Message>
    </div>
  );
}

export function LoadingRows({ label, rows = 4 }: { label: string; rows?: number }) {
  return (
    <div role="status" className="flex flex-col gap-2">
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="h-9 animate-pulse rounded-md bg-raised" />
      ))}
    </div>
  );
}
