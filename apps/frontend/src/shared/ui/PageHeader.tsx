import { Link } from 'react-router';
import { ArrowLeftIcon } from './icons';
import { useMessages } from '@/shared/i18n';

/** Heading of a create/edit page with a way back to the project. */
export function PageHeader({
  title,
  back,
}: {
  title: string;
  back?: { to: string; label: string };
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
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
    </header>
  );
}
