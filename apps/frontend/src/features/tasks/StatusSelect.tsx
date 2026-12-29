import { type Task, TASK_STATUSES, type TaskStatus } from '@task-manager/shared';
import { useRef } from 'react';
import { StatusIcon } from '@/entities/task/StatusIcon';
import { STATUS_LABELS } from '@/entities/task/labels';
import { useKeepFocusInList } from '@/shared/lib/focus';
import { ChevronIcon } from '@/shared/ui/icons';
import { useUpdateTaskStatus } from './mutations';

export function StatusSelect({ task }: { task: Task }) {
  const updateStatus = useUpdateTaskStatus(task);
  const status = updateStatus.isPending ? updateStatus.variables : task.status;

  const selectRef = useRef<HTMLSelectElement>(null);

  // Changing the status can filter the row out of the list.
  useKeepFocusInList(selectRef);

  return (
    <span className="relative inline-flex items-center">
      <span className="pointer-events-none absolute left-2">
        <StatusIcon status={status} />
      </span>
      <select
        ref={selectRef}
        aria-label={`Status of ${task.title}`}
        aria-busy={updateStatus.isPending}
        value={status}
        onChange={(event) => updateStatus.mutate(event.target.value as TaskStatus)}
        className="w-34 appearance-none pointer-coarse:w-36 rounded-md border border-transparent bg-transparent py-1 pr-6 pl-8 transition-colors hover:border-line hover:bg-raised aria-busy:opacity-60 pointer-coarse:min-h-11 pointer-coarse:text-base"
      >
        {TASK_STATUSES.map((value) => (
          <option key={value} value={value}>
            {STATUS_LABELS[value]}
          </option>
        ))}
      </select>
      <ChevronIcon className="pointer-events-none absolute right-1.5 text-muted" />
    </span>
  );
}
