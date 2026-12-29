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
    // Awaited, so the project page finds the saved project in the list.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: projectKeys.all }),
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
