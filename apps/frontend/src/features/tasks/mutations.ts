import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CreateTaskInput, Task, TaskStatus, UpdateTaskInput } from '@task-manager/shared';
import { tasksApi } from '@/entities/task/api';
import { taskKeys } from '@/entities/task/queries';
import { describeError, useMessages } from '@/shared/i18n';
import { showToast } from '@/shared/ui/toast-store';

type TaskRef = Pick<Task, 'id' | 'projectId'>;

/**
 * Refreshes every filtered list of the project. Used on failure as well: a 404 means that
 * the list on screen is out of date.
 */
function useRefreshTaskLists(projectId: string) {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: taskKeys.lists(projectId) });
}

export function useCreateTask(projectId: string) {
  return useMutation({
    mutationFn: (input: CreateTaskInput) => tasksApi.create(projectId, input),
    onSettled: useRefreshTaskLists(projectId),
  });
}

export function useUpdateTask({ id, projectId }: TaskRef) {
  return useMutation({
    mutationFn: (input: UpdateTaskInput) => tasksApi.update(id, input),
    onSettled: useRefreshTaskLists(projectId),
  });
}

export function useUpdateTaskStatus({ id, projectId }: TaskRef) {
  const t = useMessages();
  const queryClient = useQueryClient();
  const refreshLists = useRefreshTaskLists(projectId);
  return useMutation({
    // Quick successive changes run in order, so the last choice wins.
    scope: { id: `task-status-${id}` },
    mutationFn: (status: TaskStatus) => tasksApi.updateStatus(id, status),
    onError: (error) =>
      showToast('error', `${t.tasks.statusNotChanged} ${describeError(error, t)}`),
    // The status can be changed both in the list and on the task page.
    onSettled: () =>
      Promise.all([
        refreshLists(),
        queryClient.invalidateQueries({ queryKey: taskKeys.detail(id) }),
      ]),
  });
}

export function useDeleteTask({ id, projectId }: TaskRef) {
  return useMutation({
    mutationFn: () => tasksApi.delete(id),
    onSettled: useRefreshTaskLists(projectId),
  });
}
