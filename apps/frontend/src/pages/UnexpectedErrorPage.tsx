import { ButtonLink } from '@/shared/ui/Button';
import { Message } from '@/shared/ui/feedback';

export function UnexpectedErrorPage() {
  return (
    <main>
      <Message
        title="Something went wrong"
        headingLevel={1}
        action={
          <ButtonLink to="/" reloadDocument>
            Reload the app
          </ButtonLink>
        }
      >
        The page crashed unexpectedly. Your saved data is not affected.
      </Message>
    </main>
  );
}
