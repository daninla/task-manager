import { NavLink } from 'react-router';
import { ProjectBadge } from '@/entities/project/ProjectBadge';
import { useProjects } from '@/entities/project/queries';
import { paths } from '@/shared/config/paths';
import { LoadingRows } from '@/shared/ui/feedback';
import { PlusIcon } from '@/shared/ui/icons';
import { useMessages } from '@/shared/i18n';

const itemClass =
  'flex h-9 items-center gap-2.5 rounded-lg px-2 text-muted transition-colors hover:bg-raised hover:text-fg aria-[current=page]:bg-raised aria-[current=page]:font-medium aria-[current=page]:text-fg pointer-coarse:h-11';

export function ProjectNav() {
  const t = useMessages();
  const { data: projects, isPending, refetch } = useProjects();

  return (
    <nav
      aria-label={t.projects.title}
      className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 py-2 text-ui"
    >
      <p className="px-2 pb-2 text-xs font-medium text-muted">{t.projects.title}</p>
      {projects ? (
        <ul className="flex flex-col gap-0.5">
          {projects.map((project) => (
            <li key={project.id}>
              <NavLink to={paths.project(project.id)} className={itemClass}>
                <ProjectBadge project={project} />
                <span className="truncate" title={project.name}>
                  {project.name}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      ) : isPending ? (
        <LoadingRows label={t.projects.loading} rows={3} />
      ) : (
        <div className="px-2 pb-2 text-muted">
          <p>{t.projects.loadFailed}</p>
          <button
            type="button"
            className="mt-1 rounded text-fg underline underline-offset-2"
            onClick={() => void refetch()}
          >
            {t.projects.reload}
          </button>
        </div>
      )}
      <NavLink to={paths.newProject} className={`${itemClass} mt-0.5`}>
        <span className="flex size-5 items-center justify-center rounded-md border border-dashed border-line-strong">
          <PlusIcon width="12" height="12" />
        </span>
        {t.projects.new}
      </NavLink>
    </nav>
  );
}
