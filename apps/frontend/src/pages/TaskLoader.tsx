import type { Task } from '@task-manager/shared';
import type { ReactNode } from 'react';
import { useParams } from 'react-router';
import { useCurrentProject } from '@/entities/project/current-project';
import { useTask } from '@/entities/task/queries';
import { ApiError } from '@/shared/api/client';
import { useMessages } from '@/shared/i18n';
import { ErrorMessage, LoadingRows } from '@/shared/ui/feedback';
import { NotFound } from '@/shared/ui/NotFound';

/** Loads the task from the URL and renders the page only once fresh data has arrived. */
export function TaskLoader({ children }: { children: (task: Task) => ReactNode }) {
  const t = useMessages();
  const { taskId = '' } = useParams();
  const project = useCurrentProject();
  const { data: task, error, refetch, isFetchedAfterMount } = useTask(taskId);

  if (task && isFetchedAfterMount) {
    return task.projectId === project.id ? children(task) : <NotFound resource="task" />;
  }
  if (error instanceof ApiError && error.isClientError) {
    return <NotFound resource="task" />;
  }
  return error ? (
    <ErrorMessage title={t.tasks.loadOneFailed} error={error} onRetry={() => void refetch()} />
  ) : (
    <LoadingRows label={t.tasks.loadingOne} />
  );
}
