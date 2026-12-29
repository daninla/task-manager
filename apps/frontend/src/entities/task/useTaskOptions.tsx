import { TASK_PRIORITIES, TASK_STATUSES } from '@task-manager/shared';
import { useMessages } from '@/shared/i18n';
import { PriorityIcon } from './PriorityLabel';
import { StatusIcon } from './StatusIcon';

/** Statuses and priorities as translated options for selects and segmented controls. */
export function useTaskOptions() {
  const t = useMessages();
  return {
    statusOptions: TASK_STATUSES.map((status) => ({
      value: status,
      label: t.tasks.statuses[status],
      icon: <StatusIcon status={status} />,
    })),
    priorityOptions: TASK_PRIORITIES.map((priority) => ({
      value: priority,
      label: t.tasks.priorities[priority],
      icon: <PriorityIcon priority={priority} />,
    })),
  };
}
