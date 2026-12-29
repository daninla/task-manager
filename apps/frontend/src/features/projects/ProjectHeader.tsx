import type { Project } from '@task-manager/shared';
import { useNavigate } from 'react-router';
import { useProjects } from '@/entities/project/queries';
import { paths } from '@/shared/config/paths';
import { ButtonLink } from '@/shared/ui/Button';
import { PencilIcon } from '@/shared/ui/icons';
import { showToast } from '@/shared/ui/toast-store';
import { DeleteProjectButton } from './DeleteProjectButton';

export function ProjectHeader({ project }: { project: Project }) {
  const navigate = useNavigate();
  const { data: projects = [] } = useProjects();

  const handleDeleted = () => {
    showToast('success', 'Project deleted');
    const next = projects.find(({ id }) => id !== project.id);
    // Synchronous, so the deleted project never flashes as "not found".
    void navigate(next ? paths.project(next.id) : paths.home, { replace: true, flushSync: true });
  };

  return (
    <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-xl font-semibold tracking-tight [overflow-wrap:anywhere]">
          {project.name}
        </h1>
        {project.description && (
          <p className="mt-1.5 max-w-2xl whitespace-pre-line text-muted [overflow-wrap:anywhere]">
            {project.description}
          </p>
        )}
      </div>
      <div className="flex shrink-0 gap-2">
        <ButtonLink to={paths.editProject(project.id)}>
          <PencilIcon />
          Edit
        </ButtonLink>
        <DeleteProjectButton project={project} onDeleted={handleDeleted} />
      </div>
    </header>
  );
}
