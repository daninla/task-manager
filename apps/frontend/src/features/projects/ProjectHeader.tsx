import type { Project } from '@task-manager/shared';
import { useNavigate } from 'react-router';
import { ProjectBadge } from '@/entities/project/ProjectBadge';
import { useProjects } from '@/entities/project/queries';
import { paths } from '@/shared/config/paths';
import { ButtonLink } from '@/shared/ui/Button';
import { PencilIcon } from '@/shared/ui/icons';
import { showToast } from '@/shared/ui/toast-store';
import { DeleteProjectButton } from './DeleteProjectButton';
import { useMessages } from '@/shared/i18n';

export function ProjectHeader({ project }: { project: Project }) {
  const t = useMessages();
  const navigate = useNavigate();
  const { data: projects = [] } = useProjects();

  const handleDeleted = () => {
    showToast('success', t.projects.deleted);
    const next = projects.find(({ id }) => id !== project.id);
    // Synchronous, so the deleted project never flashes as "not found".
    void navigate(next ? paths.project(next.id) : paths.home, { replace: true, flushSync: true });
  };

  return (
    <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex min-w-0 gap-4">
        <ProjectBadge project={project} size="lg" />
        <div className="min-w-0">
          <h1 className="text-2xl/11 font-semibold tracking-tight [overflow-wrap:anywhere]">
            {project.name}
          </h1>
          {project.description && (
            <p className="mt-0.5 max-w-xl leading-relaxed whitespace-pre-line text-muted [overflow-wrap:anywhere]">
              {project.description}
            </p>
          )}
        </div>
      </div>
      <div className="-ml-3.5 flex shrink-0 gap-1 sm:-mr-3.5 sm:ml-0 sm:pt-1">
        <ButtonLink to={paths.editProject(project.id)} variant="ghost">
          <PencilIcon />
          {t.common.edit}
        </ButtonLink>
        <DeleteProjectButton project={project} onDeleted={handleDeleted} />
      </div>
    </header>
  );
}
