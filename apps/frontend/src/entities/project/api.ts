import type { CreateProjectInput, Project, UpdateProjectInput } from '@task-manager/shared';
import { apiRequest } from '@/shared/api/client';

export const projectsApi = {
  list: (signal?: AbortSignal) => apiRequest<Project[]>('/projects', { signal }),
  create: (body: CreateProjectInput) => apiRequest<Project>('/projects', { method: 'POST', body }),
  update: (id: string, body: UpdateProjectInput) =>
    apiRequest<Project>(`/projects/${id}`, { method: 'PATCH', body }),
  delete: (id: string) => apiRequest<undefined>(`/projects/${id}`, { method: 'DELETE' }),
};
