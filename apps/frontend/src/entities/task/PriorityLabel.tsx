import type { TaskPriority } from '@task-manager/shared';
import { useMessages } from '@/shared/i18n';
import { SignalIcon } from '@/shared/ui/icons';

const PRIORITY_STYLE = {
  LOW: { level: 1, className: 'text-muted' },
  MEDIUM: { level: 2, className: 'text-fg' },
  HIGH: { level: 3, className: 'text-high' },
} as const;

export function PriorityIcon({ priority }: { priority: TaskPriority }) {
  const { level, className } = PRIORITY_STYLE[priority];
  return <SignalIcon level={level} className={className} />;
}

export function PriorityLabel({ priority }: { priority: TaskPriority }) {
  const t = useMessages();
  return (
    <span className="inline-flex items-center gap-2 text-muted">
      <PriorityIcon priority={priority} />
      <span className="sr-only">{t.tasks.priority}:</span>
      {t.tasks.priorities[priority]}
    </span>
  );
}
