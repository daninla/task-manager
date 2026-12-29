import type { Task } from '@task-manager/shared';
import { formatIsoDate } from '@/shared/lib/dates';
import { useToday } from '@/shared/lib/useToday';
import { isOverdue } from './overdue';

export function DueDate({ task }: { task: Pick<Task, 'dueDate' | 'status'> }) {
  const today = useToday();
  if (!task.dueDate) {
    return <span className="text-muted">No due date</span>;
  }
  const overdue = isOverdue(task, today);
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className="sr-only">Due</span>
      <time
        dateTime={task.dueDate}
        className={`tabular-nums ${overdue ? 'text-danger' : 'text-muted'}`}
      >
        {formatIsoDate(task.dueDate)}
      </time>
      {overdue && (
        <span className="rounded-full bg-danger/15 px-2 py-0.5 text-xs font-medium text-danger">
          Overdue
        </span>
      )}
    </span>
  );
}
