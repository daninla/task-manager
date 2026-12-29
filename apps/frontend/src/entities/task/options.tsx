import { TASK_PRIORITIES, TASK_STATUSES } from '@task-manager/shared';
import { PRIORITY_LABELS, STATUS_LABELS } from './labels';
import { PriorityIcon } from './PriorityLabel';
import { StatusIcon } from './StatusIcon';

export const STATUS_OPTIONS = TASK_STATUSES.map((status) => ({
  value: status,
  label: STATUS_LABELS[status],
  icon: <StatusIcon status={status} />,
}));

export const PRIORITY_OPTIONS = TASK_PRIORITIES.map((priority) => ({
  value: priority,
  label: PRIORITY_LABELS[priority],
  icon: <PriorityIcon priority={priority} />,
}));
