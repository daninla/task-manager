import type { TaskFilters } from '@task-manager/shared';
import { useTaskOptions } from '@/entities/task/useTaskOptions';
import { Button } from '@/shared/ui/Button';
import { Select } from '@/shared/ui/fields';
import { SegmentedControl } from '@/shared/ui/SegmentedControl';
import { useMessages } from '@/shared/i18n';

interface TaskFilterBarProps {
  filters: TaskFilters;
  isFiltered: boolean;
  onChange: (name: keyof TaskFilters, value: string) => void;
  onClear: () => void;
}

export function TaskFilterBar({ filters, isFiltered, onChange, onClear }: TaskFilterBarProps) {
  const t = useMessages();
  const { statusOptions, priorityOptions } = useTaskOptions();
  const statusFilterOptions = [
    { value: '' as const, label: t.tasks.allStatuses },
    ...statusOptions.map(({ value, label }) => ({ value, label })),
  ];
  return (
    <div role="group" aria-label={t.tasks.filters} className="flex flex-wrap items-center gap-2">
      <div className="w-full sm:w-auto">
        {' '}
        <SegmentedControl
          label={t.tasks.filterByStatus}
          hideLabel
          name="status-filter"
          options={statusFilterOptions}
          value={filters.status ?? ''}
          onValueChange={(value) => onChange('status', value)}
        />
      </div>
      <Select
        aria-label={t.tasks.filterByPriority}
        value={filters.priority ?? ''}
        onChange={(event) => onChange('priority', event.target.value)}
      >
        <option value="">{t.tasks.allPriorities}</option>
        {priorityOptions.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
      {isFiltered && (
        <Button variant="ghost" onClick={onClear}>
          {t.tasks.clearFilters}
        </Button>
      )}
    </div>
  );
}
