import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CreateTaskInput, Task, TaskStatus } from '@task-manager/shared';
import { taskKeys } from '../../entities/task/queries';
import { apiRequest } from '../../shared/api/client';

/** Stores the saved task and refreshes every filtered list of its project. */
function useTaskSaved() {
  const queryClient = useQueryClient();
  return (task: Task) => {
    queryClient.setQueryData(taskKeys.detail(task.id), task);
    return queryClient.invalidateQueries({ queryKey: taskKeys.lists(task.projectId) });
  };
}

/** Creates a task in the project, or updates the one with `taskId`. */
export function useSaveTask(projectId: string, taskId?: string) {
  return useMutation({
    mutationFn: (body: CreateTaskInput) =>
      taskId
        ? apiRequest<Task>(`/tasks/${taskId}`, { method: 'PATCH', body })
        : apiRequest<Task>(`/projects/${projectId}/tasks`, { method: 'POST', body }),
    onSuccess: useTaskSaved(),
  });
}

export function useUpdateTaskStatus(taskId: string) {
  return useMutation({
    mutationFn: (status: TaskStatus) =>
      apiRequest<Task>(`/tasks/${taskId}/status`, { method: 'PATCH', body: { status } }),
    onSuccess: useTaskSaved(),
  });
}

export function useDeleteTask({ id, projectId }: Pick<Task, 'id' | 'projectId'>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => apiRequest<undefined>(`/tasks/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: taskKeys.detail(id) });
      return queryClient.invalidateQueries({ queryKey: taskKeys.lists(projectId) });
    },
  });
}
