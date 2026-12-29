import type { Project } from '@task-manager/shared';
import type { ReactNode } from 'react';
import { useParams } from 'react-router';
import { useProjects } from '../entities/project/queries';
import { ErrorMessage, LoadingRows } from '../shared/ui/states';
import { NotFoundPage } from './NotFoundPage';

/** Resolves the `:projectId` route param; handles loading, failure and unknown projects. */
export function ProjectBoundary({ children }: { children: (project: Project) => ReactNode }) {
  const { projectId } = useParams();
  const { data: projects, error, refetch } = useProjects();

  if (projects) {
    const project = projects.find(({ id }) => id === projectId);
    return project ? children(project) : <NotFoundPage resource="Project" />;
  }
  return error ? (
    <ErrorMessage title="Could not load the project" error={error} onRetry={() => void refetch()} />
  ) : (
    <LoadingRows label="Loading project" />
  );
}
