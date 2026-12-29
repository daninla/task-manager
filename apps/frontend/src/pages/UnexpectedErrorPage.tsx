import { ButtonLink } from '@/shared/ui/Button';
import { Message } from '@/shared/ui/feedback';
import { useMessages } from '@/shared/i18n';

export function UnexpectedErrorPage() {
  const t = useMessages();
  return (
    <main>
      <Message
        title={t.errors.crashTitle}
        headingLevel={1}
        action={
          <ButtonLink to="/" reloadDocument>
            {t.errors.reloadApp}
          </ButtonLink>
        }
      >
        {t.errors.crashText}
      </Message>
    </main>
  );
}
