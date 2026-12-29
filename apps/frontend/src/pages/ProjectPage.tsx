import { useCurrentProject } from '@/entities/project/current-project';
import { ProjectHeader } from '@/features/projects/ProjectHeader';
import { TasksSection } from '@/features/tasks/TasksSection';
import { useMessages } from '@/shared/i18n';

export function ProjectPage() {
  const t = useMessages();
  const project = useCurrentProject();
  return (
    <>
      <title>{`${project.name} · ${t.app.name}`}</title>
      <ProjectHeader project={project} />
      <TasksSection projectId={project.id} />
    </>
  );
}
