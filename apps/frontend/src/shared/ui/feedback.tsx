import type { ReactNode } from 'react';
import { Button } from './Button';
import { describeError, useMessages } from '@/shared/i18n';

interface MessageProps {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  headingLevel?: 1 | 2;
}

export function Message({ title, children, action, headingLevel = 2 }: MessageProps) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  return (
    <div className="flex flex-col items-center px-4 py-14 text-center">
      <GhostRows />
      <Heading className="mt-6 text-lg font-semibold tracking-tight">{title}</Heading>
      {children && <p className="mt-1.5 max-w-sm leading-relaxed text-muted">{children}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/** Decorative stack of blank task rows, fading out. */
function GhostRows() {
  return (
    <div aria-hidden="true" className="flex w-52 flex-col gap-1.5">
      {['w-24', 'w-32', 'w-20'].map((width, index) => (
        <div
          key={width}
          className="flex h-8 items-center gap-2.5 rounded-lg border border-line bg-raised px-2.5"
          style={{ opacity: 1 - index * 0.35 }}
        >
          <span className="size-3 rounded-full border-[1.5px] border-line-strong" />
          <span className={`h-1.5 rounded-full bg-line-strong/50 ${width}`} />
        </div>
      ))}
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
  const t = useMessages();
  return (
    <div role="alert">
      <Message title={title} action={<Button onClick={onRetry}>{t.common.tryAgain}</Button>}>
        {describeError(error, t)}
      </Message>
    </div>
  );
}

export function LoadingRows({ label, rows = 4 }: { label: string; rows?: number }) {
  return (
    <div role="status" className="flex flex-col gap-1.5">
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="h-10 animate-pulse rounded-lg bg-raised" />
      ))}
    </div>
  );
}
