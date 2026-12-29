import type { TaskStatus } from '@task-manager/shared';
import { CheckCircleIcon, CircleIcon, HalfCircleIcon } from '@/shared/ui/icons';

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
