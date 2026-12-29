import { useCurrentProject } from '@/entities/project/current-project';
import { ProjectHeader } from '@/features/projects/ProjectHeader';
import { TasksSection } from '@/features/tasks/TasksSection';

export function ProjectPage() {
  const project = useCurrentProject();
  return (
    <>
      <title>{`${project.name} · Task Manager`}</title>
      <ProjectHeader project={project} />
      <TasksSection projectId={project.id} />
    </>
  );
}
