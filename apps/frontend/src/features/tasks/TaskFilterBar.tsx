import type { TaskFilters } from '@task-manager/shared';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '@/entities/task/options';
import { Button } from '@/shared/ui/Button';
import { Select } from '@/shared/ui/fields';
import { SegmentedControl } from '@/shared/ui/SegmentedControl';

const STATUS_FILTER_OPTIONS = [
  { value: '', label: 'All' },
  ...STATUS_OPTIONS.map(({ value, label }) => ({ value, label })),
];

interface TaskFilterBarProps {
  filters: TaskFilters;
  isFiltered: boolean;
  onChange: (name: keyof TaskFilters, value: string) => void;
  onClear: () => void;
}

export function TaskFilterBar({ filters, isFiltered, onChange, onClear }: TaskFilterBarProps) {
  return (
    <div role="group" aria-label="Filter tasks" className="flex flex-wrap items-center gap-2">
      <div className="w-full sm:w-auto">
        {' '}
        <SegmentedControl
          label="Filter by status"
          hideLabel
          name="status-filter"
          options={STATUS_FILTER_OPTIONS}
          value={filters.status ?? ''}
          onChange={(event) => onChange('status', event.target.value)}
        />
      </div>
      <Select
        aria-label="Filter by priority"
        value={filters.priority ?? ''}
        onChange={(event) => onChange('priority', event.target.value)}
      >
        <option value="">All priorities</option>
        {PRIORITY_OPTIONS.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
      {isFiltered && (
        <Button variant="ghost" onClick={onClear}>
          Clear filters
        </Button>
      )}
    </div>
  );
}
