import { Link } from 'react-router';
import { buttonClass } from '../shared/ui/button-styles';
import { Message } from '../shared/ui/states';

export function NotFoundPage({ resource = 'Page' }: { resource?: 'Page' | 'Project' | 'Task' }) {
  const title = `${resource} not found`;
  return (
    <>
      <title>{`${title} · Task Manager`}</title>
      <Message
        title={title}
        headingLevel={1}
        action={
          <Link to="/" className={buttonClass.secondary}>
            Go to dashboard
          </Link>
        }
      >
        It may have been deleted, or the link is incorrect.
      </Message>
    </>
  );
}
