import type { Task } from '@task-manager/shared';

/** ISO calendar days compare correctly as strings, without any timezone conversion. */
export const isOverdue = (
  { dueDate, status }: Pick<Task, 'dueDate' | 'status'>,
  today: string,
): boolean => dueDate !== null && dueDate < today && status !== 'DONE';
