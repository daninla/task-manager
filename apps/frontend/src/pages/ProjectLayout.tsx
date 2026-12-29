import { Outlet, useParams } from 'react-router';
import { useProjects } from '@/entities/project/queries';
import { ErrorMessage, LoadingRows } from '@/shared/ui/feedback';
import { NotFound } from '@/shared/ui/NotFound';
import { useMessages } from '@/shared/i18n';

/**
 * Loads the project from the URL once for all nested pages, which read it with
 * `useCurrentProject()` and never deal with loading, failure or unknown IDs themselves.
 */
export function ProjectLayout() {
  const t = useMessages();
  const { projectId } = useParams();
  const { data: projects, error, refetch } = useProjects();

  if (projects) {
    const project = projects.find(({ id }) => id === projectId);
    return project ? (
      <Outlet key={project.id} context={project} />
    ) : (
      <NotFound resource="project" />
    );
  }
  return error ? (
    <ErrorMessage title={t.projects.loadOneFailed} error={error} onRetry={() => void refetch()} />
  ) : (
    <LoadingRows label={t.projects.loadingOne} />
  );
}
