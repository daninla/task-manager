import { type Task, type TaskFilters, taskFiltersSchema } from '@task-manager/shared';
import { useSearchParams } from 'react-router';

/** Filters live in the URL, so they survive reloads and can be shared. */
export function useTaskFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const setFilter = (name: keyof TaskFilters, value: string) =>
    setSearchParams(
      (current) => {
        if (value) current.set(name, value);
        else current.delete(name);
        return current;
      },
      { replace: true },
    );

  const filters = parseTaskFilters(searchParams);
  return {
    filters,
    isFiltered: Boolean(filters.status || filters.priority),
    setFilter,
    clearFilters: () => setSearchParams({}, { replace: true }),
  };
}

/** Unknown values from a hand-edited URL are ignored instead of breaking the page. */
function parseTaskFilters(searchParams: URLSearchParams): TaskFilters {
  const { status, priority } = taskFiltersSchema.shape;
  const parsedStatus = status.safeParse(searchParams.get('status') ?? undefined).data;
  const parsedPriority = priority.safeParse(searchParams.get('priority') ?? undefined).data;
  return {
    ...(parsedStatus && { status: parsedStatus }),
    ...(parsedPriority && { priority: parsedPriority }),
  };
}

export const matchesFilters = (task: Task, { status, priority }: TaskFilters): boolean =>
  (!status || task.status === status) && (!priority || task.priority === priority);
