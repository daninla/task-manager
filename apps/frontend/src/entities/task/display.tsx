import type { Task, TaskPriority, TaskStatus } from '@task-manager/shared';
import { formatIsoDate } from '../../shared/lib/dates';
import { useToday } from '../../shared/lib/useToday';
import {
  AlertIcon,
  CheckCircleIcon,
  CircleIcon,
  HalfCircleIcon,
  SignalIcon,
} from '../../shared/ui/icons';
import { PRIORITY_LABELS } from './labels';
import { isOverdue } from './overdue';

export function StatusIcon({ status }: { status: TaskStatus }) {
  switch (status) {
    case 'TODO':
      return <CircleIcon className="text-muted" />;
    case 'IN_PROGRESS':
      return <HalfCircleIcon className="text-warning" />;
    case 'DONE':
      return <CheckCircleIcon className="text-success" />;
  }
}

const PRIORITY_STYLE = {
  LOW: { level: 1, className: 'text-muted' },
  MEDIUM: { level: 2, className: 'text-fg' },
  HIGH: { level: 3, className: 'text-high' },
} as const;

export function PriorityLabel({ priority }: { priority: TaskPriority }) {
  const { level, className } = PRIORITY_STYLE[priority];
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <SignalIcon level={level} />
      <span className="sr-only">Priority:</span>
      {PRIORITY_LABELS[priority]}
    </span>
  );
}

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
