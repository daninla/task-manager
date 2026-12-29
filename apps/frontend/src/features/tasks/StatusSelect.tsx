import type { Task, TaskStatus } from '@task-manager/shared';
import { useRef } from 'react';
import { StatusIcon } from '@/entities/task/StatusIcon';
import { useTaskOptions } from '@/entities/task/useTaskOptions';
import { useKeepFocusInList } from '@/shared/lib/focus';
import { ChevronIcon } from '@/shared/ui/icons';
import { useUpdateTaskStatus } from './mutations';
import { useMessages } from '@/shared/i18n';

export function StatusSelect({ task }: { task: Task }) {
  const t = useMessages();
  const { statusOptions } = useTaskOptions();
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
        aria-label={t.tasks.statusOf(task.title)}
        aria-busy={updateStatus.isPending}
        value={status}
        onChange={(event) => updateStatus.mutate(event.target.value as TaskStatus)}
        className="field-sizing-content h-8 md:w-39 appearance-none rounded-lg border border-transparent bg-transparent pr-7 pl-8 transition-colors hover:border-line hover:bg-hover aria-busy:opacity-60 pointer-coarse:h-11 pointer-coarse:text-base"
      >
        {statusOptions.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <ChevronIcon className="pointer-events-none absolute right-1.5 text-muted" />
    </span>
  );
}
