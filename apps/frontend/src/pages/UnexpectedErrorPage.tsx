import { buttonClass } from '../shared/ui/button-styles';
import { Message } from '../shared/ui/states';

export function UnexpectedErrorPage() {
  return (
    <main>
      <Message
        title="Something went wrong"
        headingLevel={1}
        action={
          <a href="/" className={buttonClass.secondary}>
            Reload the app
          </a>
        }
      >
        The page crashed unexpectedly. Your saved data is not affected.
      </Message>
    </main>
  );
}
