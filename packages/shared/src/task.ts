import { z } from 'zod';
import {
  EMPTY_UPDATE_MESSAGE,
  hasAtLeastOneField,
  optionalDescription,
  requiredText,
} from './common.js';

export const TASK_TITLE_MAX_LENGTH = 200;
export const DUE_DATE_MIN = '1900-01-01';

export const TASK_STATUSES = ['TODO', 'IN_PROGRESS', 'DONE'] as const;
export const TASK_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH'] as const;

export const taskStatusSchema = z.enum(
  TASK_STATUSES,
  `Status must be one of: ${TASK_STATUSES.join(', ')}`,
);
export const taskPrioritySchema = z.enum(
  TASK_PRIORITIES,
  `Priority must be one of: ${TASK_PRIORITIES.join(', ')}`,
);

export type TaskStatus = z.infer<typeof taskStatusSchema>;
export type TaskPriority = z.infer<typeof taskPrioritySchema>;

/** A calendar day (`YYYY-MM-DD`), never a moment in time. Blank input means "no due date". */
const dueDateSchema = z
  .string('Due date must be a valid date in YYYY-MM-DD format')
  .trim()
  .nullable()
  .transform((value) => value || null)
  .pipe(
    z.iso
      .date('Due date must be a valid date in YYYY-MM-DD format')
      .refine((value) => value >= DUE_DATE_MIN, `Due date must be ${DUE_DATE_MIN} or later`)
      .nullable(),
  )
  .optional();

// No defaults here: a default would silently overwrite omitted fields on PATCH.
const taskFields = {
  title: requiredText('Title', TASK_TITLE_MAX_LENGTH),
  description: optionalDescription,
  status: taskStatusSchema,
  priority: taskPrioritySchema,
  dueDate: dueDateSchema,
};

export const createTaskSchema = z.strictObject({
  ...taskFields,
  status: taskFields.status.default('TODO'),
  priority: taskFields.priority.default('MEDIUM'),
});

/** `projectId` is deliberately absent: a task cannot be moved to another project. */
export const updateTaskSchema = z
  .strictObject(taskFields)
  .partial()
  .refine(hasAtLeastOneField, EMPTY_UPDATE_MESSAGE);

export const updateTaskStatusSchema = z.strictObject({ status: taskStatusSchema });

export const taskFiltersSchema = z.strictObject({
  status: taskStatusSchema.optional(),
  priority: taskPrioritySchema.optional(),
});

export type TaskFormValues = z.input<typeof createTaskSchema>;
export type CreateTaskInput = z.output<typeof createTaskSchema>;
export type UpdateTaskInput = z.output<typeof updateTaskSchema>;
export type UpdateTaskStatusInput = z.output<typeof updateTaskStatusSchema>;
export type TaskFilters = z.output<typeof taskFiltersSchema>;

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  /** Calendar date in `YYYY-MM-DD` format. */
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}
