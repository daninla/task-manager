import { Link } from 'react-router';

/** Heading of a create/edit page with a way back to the project. */
export function PageHeader({
  title,
  back,
}: {
  title: string;
  back?: { to: string; label: string };
}) {
  return (
    <header className="mb-6">
      <title>{`${title} · Task Manager`}</title>
      {back && (
        <Link
          to={back.to}
          className="mb-2 inline-block max-w-full truncate rounded text-muted hover:text-fg"
        >
          ← {back.label}
        </Link>
      )}
      <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
    </header>
  );
}
