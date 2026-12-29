import { useQuery } from '@tanstack/react-query';
import type { Task, TaskFilters } from '@task-manager/shared';
import { apiRequest } from '../../shared/api/client';

export const taskKeys = {
  lists: (projectId: string) => ['tasks', 'list', projectId] as const,
  list: (projectId: string, filters: TaskFilters) =>
    [...taskKeys.lists(projectId), filters] as const,
  detail: (taskId: string) => ['tasks', 'detail', taskId] as const,
};

export const useTasks = (projectId: string, filters: TaskFilters) =>
  useQuery({
    queryKey: taskKeys.list(projectId, filters),
    queryFn: ({ signal }) => {
      const query = new URLSearchParams(filters).toString();
      return apiRequest<Task[]>(`/projects/${projectId}/tasks${query && `?${query}`}`, { signal });
    },
    // Keep rows on screen while filters change, but never show another project's tasks.
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[2] === projectId ? previous : undefined,
  });

export const useTask = (taskId: string) =>
  useQuery({
    queryKey: taskKeys.detail(taskId),
    // Only the edit form reads it, and it must start from fresh values.
    gcTime: 0,
    queryFn: ({ signal }) => apiRequest<Task>(`/tasks/${encodeURIComponent(taskId)}`, { signal }),
  });
