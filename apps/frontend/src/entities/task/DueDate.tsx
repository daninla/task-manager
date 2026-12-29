import type { Task } from '@task-manager/shared';
import { formatIsoDate } from '@/shared/lib/dates';
import { useToday } from '@/shared/lib/useToday';
import { AlertIcon } from '@/shared/ui/icons';
import { isOverdue } from './overdue';

export function DueDate({ task }: { task: Pick<Task, 'dueDate' | 'status'> }) {
  const today = useToday();
  if (!task.dueDate) {
    return <span className="text-muted">No due date</span>;
  }
  const overdue = isOverdue(task, today);
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap ${overdue ? 'text-danger' : 'text-muted'}`}
    >
      {overdue && (
        <>
          <AlertIcon />
          <span className="font-medium">Overdue</span>
        </>
      )}
      <span className="sr-only">Due</span>
      <time dateTime={task.dueDate}>{formatIsoDate(task.dueDate)}</time>
    </span>
  );
}
