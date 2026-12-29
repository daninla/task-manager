import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CreateTaskInput, Task, TaskStatus, UpdateTaskInput } from '@task-manager/shared';
import { taskKeys } from '../../entities/task/queries';
import { apiRequest } from '../../shared/api/client';
import { showToast } from '../../shared/ui/toast-store';

/**
 * Refreshes every filtered list of the project. Used on failure as well: a 404 means that
 * the list on screen is out of date.
 */
function useRefreshTaskLists(projectId: string) {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: taskKeys.lists(projectId) });
}

/** Creates a task in the project, or updates the one with `taskId`. */
export function useSaveTask(projectId: string, taskId?: string) {
  return useMutation({
    mutationFn: (body: CreateTaskInput | UpdateTaskInput) =>
      taskId
        ? apiRequest<Task>(`/tasks/${taskId}`, { method: 'PATCH', body })
        : apiRequest<Task>(`/projects/${projectId}/tasks`, { method: 'POST', body }),
    onSettled: useRefreshTaskLists(projectId),
  });
}

export function useUpdateTaskStatus({ id, projectId }: Pick<Task, 'id' | 'projectId'>) {
  return useMutation({
    // Quick successive changes run in order, so the last choice wins.
    scope: { id: `task-status-${id}` },
    mutationFn: (status: TaskStatus) =>
      apiRequest<Task>(`/tasks/${id}/status`, { method: 'PATCH', body: { status } }),
    onError: (error) => showToast('error', `Status not changed. ${error.message}`),
    onSettled: useRefreshTaskLists(projectId),
  });
}

export function useDeleteTask({ id, projectId }: Pick<Task, 'id' | 'projectId'>) {
  return useMutation({
    mutationFn: () => apiRequest<undefined>(`/tasks/${id}`, { method: 'DELETE' }),
    onSettled: useRefreshTaskLists(projectId),
  });
}
