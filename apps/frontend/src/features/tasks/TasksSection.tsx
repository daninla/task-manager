import { useLocation } from 'react-router';
import { useTasks } from '@/entities/task/queries';
import { paths } from '@/shared/config/paths';
import { useMessages } from '@/shared/i18n';
import { Button, ButtonLink } from '@/shared/ui/Button';
import { ErrorMessage, LoadingRows, Message } from '@/shared/ui/feedback';
import { PlusIcon } from '@/shared/ui/icons';
import { TaskFilterBar } from './TaskFilterBar';
import { TaskList } from './TaskList';
import { useTaskFilters } from './useTaskFilters';

/** The filterable task list of one project, including its loading, empty and error states. */
export function TasksSection({ projectId }: { projectId: string }) {
  const t = useMessages();
  const { search } = useLocation();
  const { filters, isFiltered, setFilter, clearFilters } = useTaskFilters();
  const { data: tasks, error, refetch, isPlaceholderData } = useTasks(projectId, filters);

  const renderContent = () => {
    if (!tasks) {
      return error ? (
        <ErrorMessage title={t.tasks.loadFailed} error={error} onRetry={() => void refetch()} />
      ) : (
        <LoadingRows label={t.tasks.loading} />
      );
    }
    if (tasks.length > 0) {
      return <TaskList tasks={tasks} />;
    }
    return isFiltered ? (
      <Message
        title={t.tasks.noMatchesTitle}
        action={<Button onClick={clearFilters}>{t.tasks.showAll}</Button>}
      >
        {t.tasks.noMatchesText}
      </Message>
    ) : (
      <Message title={t.tasks.emptyTitle}>{t.tasks.emptyText}</Message>
    );
  };

  return (
    <section aria-labelledby="tasks-heading">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id="tasks-heading" className="flex items-center gap-2 text-base font-semibold">
          {t.tasks.title}
          {tasks && (
            <span className="rounded-full bg-raised px-2 py-0.5 text-xs font-medium tabular-nums text-muted">
              {tasks.length}
            </span>
          )}
        </h2>
        <ButtonLink to={paths.newTask(projectId, search)} variant="primary">
          <PlusIcon />
          {t.tasks.new}
        </ButtonLink>
      </div>
      <div className="mb-3">
        <TaskFilterBar
          filters={filters}
          isFiltered={isFiltered}
          onChange={setFilter}
          onClear={clearFilters}
        />
      </div>
      <div aria-busy={isPlaceholderData} className="transition-opacity aria-busy:opacity-60">
        {renderContent()}
      </div>
    </section>
  );
}
