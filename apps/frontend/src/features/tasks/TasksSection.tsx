import { useLocation } from 'react-router';
import { useTasks } from '@/entities/task/queries';
import { paths } from '@/shared/config/paths';
import { Button, ButtonLink } from '@/shared/ui/Button';
import { ErrorMessage, LoadingRows, Message } from '@/shared/ui/feedback';
import { PlusIcon } from '@/shared/ui/icons';
import { TaskFilterBar } from './TaskFilterBar';
import { TaskList } from './TaskList';
import { useTaskFilters } from './useTaskFilters';

/** The filterable task list of one project, including its loading, empty and error states. */
export function TasksSection({ projectId }: { projectId: string }) {
  const { search } = useLocation();
  const { filters, isFiltered, setFilter, clearFilters } = useTaskFilters();
  const { data: tasks, error, refetch, isPlaceholderData } = useTasks(projectId, filters);

  const renderContent = () => {
    if (!tasks) {
      return error ? (
        <ErrorMessage title="Could not load tasks" error={error} onRetry={() => void refetch()} />
      ) : (
        <LoadingRows label="Loading tasks" />
      );
    }
    if (tasks.length > 0) {
      return <TaskList tasks={tasks} />;
    }
    return isFiltered ? (
      <Message
        title="No matching tasks"
        action={<Button onClick={clearFilters}>Show all tasks</Button>}
      >
        No tasks in this project match the selected filters.
      </Message>
    ) : (
      <Message title="No tasks yet">
        Add the first task to start tracking work in this project.
      </Message>
    );
  };

  return (
    <section aria-labelledby="tasks-heading">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 id="tasks-heading" className="flex items-baseline gap-2 font-semibold">
          Tasks
          {tasks && <span className="font-normal text-muted tabular-nums">{tasks.length}</span>}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <TaskFilterBar
            filters={filters}
            isFiltered={isFiltered}
            onChange={setFilter}
            onClear={clearFilters}
          />
          <ButtonLink to={paths.newTask(projectId, search)} variant="primary">
            <PlusIcon />
            New task
          </ButtonLink>
        </div>
      </div>
      <div aria-busy={isPlaceholderData} className="transition-opacity aria-busy:opacity-60">
        {renderContent()}
      </div>
    </section>
  );
}
