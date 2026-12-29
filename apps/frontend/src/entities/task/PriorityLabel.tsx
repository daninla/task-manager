import type { TaskPriority } from '@task-manager/shared';
import { SignalIcon } from '@/shared/ui/icons';
import { PRIORITY_LABELS } from './labels';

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
