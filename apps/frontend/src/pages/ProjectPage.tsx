import type { Project } from '@task-manager/shared';
import { Link, useLocation, useNavigate } from 'react-router';
import { useProjects } from '../entities/project/queries';
import { useTasks } from '../entities/task/queries';
import { DeleteProjectButton } from '../features/projects/DeleteProjectButton';
import { TaskFilterBar } from '../features/tasks/TaskFilterBar';
import { TaskList } from '../features/tasks/TaskList';
import { useTaskFilters } from '../features/tasks/useTaskFilters';
import { buttonClass } from '../shared/ui/button-styles';
import { PencilIcon, PlusIcon } from '../shared/ui/icons';
import { ErrorMessage, LoadingRows, Message } from '../shared/ui/states';
import { showToast } from '../shared/ui/toast-store';
import { ProjectBoundary } from './ProjectBoundary';

export function ProjectPage() {
  return (
    <ProjectBoundary>
      {(project) => (
        <>
          <title>{`${project.name} · Task Manager`}</title>
          <ProjectHeader project={project} />
          <ProjectTasks key={project.id} projectId={project.id} />
        </>
      )}
    </ProjectBoundary>
  );
}

function ProjectHeader({ project }: { project: Project }) {
  const navigate = useNavigate();
  const { data: projects = [] } = useProjects();

  const onDeleted = () => {
    showToast('success', 'Project deleted');
    const next = projects.find(({ id }) => id !== project.id);
    // Synchronous, so the deleted project never flashes as "not found".
    void navigate(next ? `/projects/${next.id}` : '/', { replace: true, flushSync: true });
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
        <Link to={`/projects/${project.id}/edit`} className={buttonClass.secondary}>
          <PencilIcon />
          Edit
        </Link>
        <DeleteProjectButton project={project} onDeleted={onDeleted} />
      </div>
    </header>
  );
}

function ProjectTasks({ projectId }: { projectId: string }) {
  const { search } = useLocation();
  const { filters, setFilter, clearFilters } = useTaskFilters();
  const { data: tasks, error, refetch, isPlaceholderData } = useTasks(projectId, filters);
  const isFiltered = Boolean(filters.status || filters.priority);
  const newTaskLink = (
    <Link to={`/projects/${projectId}/tasks/new${search}`} className={buttonClass.primary}>
      <PlusIcon />
      New task
    </Link>
  );

  return (
    <section aria-labelledby="tasks-heading">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 id="tasks-heading" className="flex items-baseline gap-2 font-semibold">
          Tasks
          {tasks && <span className="font-normal text-muted tabular-nums">{tasks.length}</span>}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <TaskFilterBar filters={filters} onChange={setFilter} onClear={clearFilters} />
          {newTaskLink}
        </div>
      </div>

      {tasks ? (
        <div aria-busy={isPlaceholderData} className="transition-opacity aria-busy:opacity-60">
          {tasks.length > 0 ? (
            <TaskList tasks={tasks} />
          ) : isFiltered ? (
            <Message
              title="No matching tasks"
              action={
                <button type="button" className={buttonClass.secondary} onClick={clearFilters}>
                  Show all tasks
                </button>
              }
            >
              No tasks in this project match the selected filters.
            </Message>
          ) : (
            <Message title="No tasks yet">
              Add the first task to start tracking work in this project.
            </Message>
          )}
        </div>
      ) : error ? (
        <ErrorMessage title="Could not load tasks" error={error} onRetry={() => void refetch()} />
      ) : (
        <LoadingRows label="Loading tasks" />
      )}
    </section>
  );
}
