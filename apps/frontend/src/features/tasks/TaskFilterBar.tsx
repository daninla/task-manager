import { TASK_PRIORITIES, TASK_STATUSES, type TaskFilters } from '@task-manager/shared';
import { PRIORITY_LABELS, STATUS_LABELS } from '../../entities/task/labels';
import { buttonClass } from '../../shared/ui/button-styles';
import { Select } from '../../shared/ui/fields';

interface TaskFilterBarProps {
  filters: TaskFilters;
  onChange: (name: keyof TaskFilters, value: string) => void;
  onClear: () => void;
}

export function TaskFilterBar({ filters, onChange, onClear }: TaskFilterBarProps) {
  return (
    <div role="group" aria-label="Filter tasks" className="flex flex-wrap items-center gap-2">
      <Select
        aria-label="Filter by status"
        className="py-1.5"
        value={filters.status ?? ''}
        onChange={(event) => onChange('status', event.target.value)}
      >
        <option value="">All statuses</option>
        {TASK_STATUSES.map((status) => (
          <option key={status} value={status}>
            {STATUS_LABELS[status]}
          </option>
        ))}
      </Select>
      <Select
        aria-label="Filter by priority"
        className="py-1.5"
        value={filters.priority ?? ''}
        onChange={(event) => onChange('priority', event.target.value)}
      >
        <option value="">All priorities</option>
        {TASK_PRIORITIES.map((priority) => (
          <option key={priority} value={priority}>
            {PRIORITY_LABELS[priority]}
          </option>
        ))}
      </Select>
      {(filters.status || filters.priority) && (
        <button type="button" className={buttonClass.secondary} onClick={onClear}>
          Clear filters
        </button>
      )}
    </div>
  );
}
