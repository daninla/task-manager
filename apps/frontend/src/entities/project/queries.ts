import { useQuery } from '@tanstack/react-query';
import type { Project } from '@task-manager/shared';
import { apiRequest } from '../../shared/api/client';

export const projectKeys = { all: ['projects'] as const };

export const useProjects = () =>
  useQuery({
    queryKey: projectKeys.all,
    queryFn: ({ signal }) => apiRequest<Project[]>('/projects', { signal }),
  });
