import { paths } from '@/shared/config/paths';
import { ButtonLink } from './Button';
import { Message } from './feedback';

export function NotFound({ resource = 'Page' }: { resource?: 'Page' | 'Project' | 'Task' }) {
  const title = `${resource} not found`;
  return (
    <>
      <title>{`${title} · Task Manager`}</title>
      <Message
        title={title}
        headingLevel={1}
        action={<ButtonLink to={paths.home}>Go to dashboard</ButtonLink>}
      >
        It may have been deleted, or the link is incorrect.
      </Message>
    </>
  );
}
