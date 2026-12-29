import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CreateProjectInput, Project, UpdateProjectInput } from '@task-manager/shared';
import { projectsApi } from '@/entities/project/api';
import { projectKeys } from '@/entities/project/queries';
import { taskKeys } from '@/entities/task/queries';

/**
 * Writes the result of a mutation straight to the project list and then refetches it.
 * Navigation depends on the list, so it must be right even if the refetch fails.
 */
function useUpdateProjectList() {
  const queryClient = useQueryClient();
  return async (update: (projects: Project[]) => Project[]) => {
    await queryClient.cancelQueries({ queryKey: projectKeys.all });
    queryClient.setQueryData<Project[]>(
      projectKeys.all,
      (projects) => projects && update(projects),
    );
    void queryClient.invalidateQueries({ queryKey: projectKeys.all });
  };
}

export function useCreateProject() {
  const updateList = useUpdateProjectList();
  return useMutation({
    mutationFn: (input: CreateProjectInput) => projectsApi.create(input),
    onSuccess: (created) => updateList((projects) => [...projects, created]),
  });
}

export function useUpdateProject(projectId: string) {
  const updateList = useUpdateProjectList();
  return useMutation({
    mutationFn: (input: UpdateProjectInput) => projectsApi.update(projectId, input),
    onSuccess: (updated) =>
      updateList((projects) =>
        projects.map((project) => (project.id === projectId ? updated : project)),
      ),
  });
}

export function useDeleteProject(projectId: string) {
  const queryClient = useQueryClient();
  const updateList = useUpdateProjectList();
  return useMutation({
    mutationFn: () => projectsApi.delete(projectId),
    onSuccess: async () => {
      await updateList((projects) => projects.filter((project) => project.id !== projectId));
      queryClient.removeQueries({ queryKey: taskKeys.lists(projectId), type: 'inactive' });
    },
  });
}
