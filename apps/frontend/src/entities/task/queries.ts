import { useQuery } from '@tanstack/react-query';
import type { TaskFilters } from '@task-manager/shared';
import { tasksApi } from './api';

export const taskKeys = {
  lists: (projectId: string) => ['tasks', 'list', projectId] as const,
  list: (projectId: string, filters: TaskFilters) =>
    [...taskKeys.lists(projectId), filters] as const,
  detail: (taskId: string) => ['tasks', 'detail', taskId] as const,
};

export const useTasks = (projectId: string, filters: TaskFilters) =>
  useQuery({
    queryKey: taskKeys.list(projectId, filters),
    queryFn: ({ signal }) => tasksApi.list(projectId, filters, signal),
    // Keep rows on screen while filters change, but never show another project's tasks.
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[2] === projectId ? previous : undefined,
  });

export const useTask = (taskId: string) =>
  useQuery({
    queryKey: taskKeys.detail(taskId),
    // Always refetched on opening, so the edit form never starts from outdated values.
    staleTime: 0,
    queryFn: ({ signal }) => tasksApi.get(taskId, signal),
  });
