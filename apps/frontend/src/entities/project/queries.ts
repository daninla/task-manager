import { useQuery } from '@tanstack/react-query';
import { projectsApi } from './api';

export const projectKeys = { all: ['projects'] as const };

export const useProjects = () =>
  useQuery({
    queryKey: projectKeys.all,
    queryFn: ({ signal }) => projectsApi.list(signal),
  });
