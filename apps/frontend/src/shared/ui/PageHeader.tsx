import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { useMessages } from '@/shared/i18n';
import { ArrowLeftIcon } from './icons';

/** Page heading with an optional way back and an action on the right. */
export function PageHeader({
  title,
  back,
  action,
}: {
  title: string;
  back?: { to: string; label: string };
  action?: ReactNode;
}) {
  const t = useMessages();
  return (
    <header className="mb-8">
      <title>{`${title} · ${t.app.name}`}</title>
      {back && (
        <Link
          to={back.to}
          className="mb-4 inline-flex max-w-full items-center gap-1.5 rounded text-ui text-muted transition-colors hover:text-fg"
        >
          <ArrowLeftIcon className="shrink-0" />
          <span className="truncate">{back.label}</span>
        </Link>
      )}
      <div className="flex items-start justify-between gap-4">
        <h1 className="min-w-0 text-2xl font-semibold tracking-tight [overflow-wrap:anywhere]">
          {title}
        </h1>
        {action && <div className="-mr-3.5 shrink-0">{action}</div>}
      </div>
    </header>
  );
}
