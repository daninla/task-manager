import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CreateProjectInput, Project, UpdateProjectInput } from '@task-manager/shared';
import { projectKeys } from '../../entities/project/queries';
import { taskKeys } from '../../entities/task/queries';
import { apiRequest } from '../../shared/api/client';

/** Creates a project, or updates the one with `projectId`. */
export function useSaveProject(projectId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateProjectInput | UpdateProjectInput) =>
      projectId
        ? apiRequest<Project>(`/projects/${projectId}`, { method: 'PATCH', body })
        : apiRequest<Project>('/projects', { method: 'POST', body }),
    // Written to the list directly: the project page must find it even if the refetch fails.
    onSuccess: async (saved) => {
      await queryClient.cancelQueries({ queryKey: projectKeys.all });
      queryClient.setQueryData<Project[]>(projectKeys.all, (projects) =>
        projectId
          ? projects?.map((project) => (project.id === saved.id ? saved : project))
          : projects && [...projects, saved],
      );
      void queryClient.invalidateQueries({ queryKey: projectKeys.all });
    },
  });
}

export function useDeleteProject(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => apiRequest<undefined>(`/projects/${projectId}`, { method: 'DELETE' }),
    onSuccess: async () => {
      await queryClient.cancelQueries({ queryKey: projectKeys.all });
      queryClient.setQueryData<Project[]>(projectKeys.all, (projects) =>
        projects?.filter((project) => project.id !== projectId),
      );
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: projectKeys.all });
      queryClient.removeQueries({ queryKey: taskKeys.lists(projectId), type: 'inactive' });
    },
  });
}
