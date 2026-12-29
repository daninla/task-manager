import { Navigate } from 'react-router';
import { useProjects } from '@/entities/project/queries';
import { paths } from '@/shared/config/paths';
import { useMessages } from '@/shared/i18n';
import { ButtonLink } from '@/shared/ui/Button';
import { ErrorMessage, LoadingRows, Message } from '@/shared/ui/feedback';
import { PlusIcon } from '@/shared/ui/icons';

export function HomePage() {
  const t = useMessages();
  const { data: projects, error, refetch } = useProjects();

  if (!projects) {
    return error ? (
      <ErrorMessage title={t.projects.loadFailed} error={error} onRetry={() => void refetch()} />
    ) : (
      <LoadingRows label={t.projects.loading} />
    );
  }
  const [firstProject] = projects;
  if (firstProject) {
    return <Navigate to={paths.project(firstProject.id)} replace />;
  }
  return (
    <>
      <title>{t.app.name}</title>
      <Message
        title={t.projects.emptyTitle}
        headingLevel={1}
        action={
          <ButtonLink to={paths.newProject} variant="primary">
            <PlusIcon />
            {t.projects.create}
          </ButtonLink>
        }
      >
        {t.projects.emptyText}
      </Message>
    </>
  );
}
