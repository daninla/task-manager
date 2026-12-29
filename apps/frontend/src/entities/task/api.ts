import type {
  CreateTaskInput,
  Task,
  TaskFilters,
  TaskStatus,
  UpdateTaskInput,
} from '@task-manager/shared';
import { apiRequest } from '@/shared/api/client';

export const tasksApi = {
  list: (projectId: string, filters: TaskFilters, signal?: AbortSignal) => {
    const query = new URLSearchParams(filters).toString();
    return apiRequest<Task[]>(`/projects/${projectId}/tasks${query && `?${query}`}`, { signal });
  },
  get: (id: string, signal?: AbortSignal) =>
    apiRequest<Task>(`/tasks/${encodeURIComponent(id)}`, { signal }),
  create: (projectId: string, body: CreateTaskInput) =>
    apiRequest<Task>(`/projects/${projectId}/tasks`, { method: 'POST', body }),
  update: (id: string, body: UpdateTaskInput) =>
    apiRequest<Task>(`/tasks/${id}`, { method: 'PATCH', body }),
  updateStatus: (id: string, status: TaskStatus) =>
    apiRequest<Task>(`/tasks/${id}/status`, { method: 'PATCH', body: { status } }),
  delete: (id: string) => apiRequest<undefined>(`/tasks/${id}`, { method: 'DELETE' }),
};
