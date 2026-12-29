import { paths } from '@/shared/config/paths';
import { ButtonLink } from './Button';
import { Message } from './feedback';
import { useMessages } from '@/shared/i18n';

export function NotFound({ resource = 'page' }: { resource?: 'page' | 'project' | 'task' }) {
  const t = useMessages();
  const title = t.notFound[resource];
  return (
    <>
      <title>{`${title} · ${t.app.name}`}</title>
      <Message
        title={title}
        headingLevel={1}
        action={<ButtonLink to={paths.home}>{t.notFound.goHome}</ButtonLink>}
      >
        {t.notFound.text}
      </Message>
    </>
  );
}
