import type { Task } from '@task-manager/shared';
import { todayIsoDate } from '../../shared/lib/dates';

/** ISO calendar days compare correctly as strings, without any timezone conversion. */
export const isOverdue = (
  { dueDate, status }: Pick<Task, 'dueDate' | 'status'>,
  today = todayIsoDate(),
): boolean => dueDate !== null && dueDate < today && status !== 'DONE';
