import { NavLink } from 'react-router';
import { useProjects } from '@/entities/project/queries';
import { paths } from '@/shared/config/paths';
import { ButtonLink } from '@/shared/ui/Button';
import { FolderIcon, PlusIcon } from '@/shared/ui/icons';
import { LoadingRows } from '@/shared/ui/feedback';

export function ProjectNav() {
  const { data: projects, isPending, refetch } = useProjects();

  return (
    <nav aria-label="Projects" className="flex min-h-0 flex-1 flex-col gap-2 px-3 pb-4">
      <p className="px-2 pt-2 text-xs font-medium text-muted">Projects</p>
      <div className="min-h-0 flex-1 overflow-y-auto p-0.5">
        {projects ? (
          <ul className="flex flex-col gap-0.5">
            {projects.map((project) => (
              <li key={project.id}>
                <NavLink
                  to={paths.project(project.id)}
                  className="flex items-center gap-2 rounded-md px-2 py-1.5 text-muted transition-colors hover:bg-raised hover:text-fg aria-[current=page]:bg-raised aria-[current=page]:font-medium aria-[current=page]:text-fg pointer-coarse:min-h-11"
                >
                  <FolderIcon className="shrink-0" />
                  <span className="truncate" title={project.name}>
                    {project.name}
                  </span>
                </NavLink>
              </li>
            ))}
            {projects.length === 0 && <li className="px-2 py-1.5 text-muted">No projects yet</li>}
          </ul>
        ) : isPending ? (
          <LoadingRows label="Loading projects" rows={3} />
        ) : (
          <div className="px-2 text-muted">
            <p>Could not load projects.</p>
            <button
              type="button"
              className="mt-1 rounded text-fg underline underline-offset-2"
              onClick={() => void refetch()}
            >
              Reload projects
            </button>
          </div>
        )}
      </div>
      <ButtonLink to={paths.newProject}>
        <PlusIcon />
        New project
      </ButtonLink>
    </nav>
  );
}
