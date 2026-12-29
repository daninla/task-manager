import { zodResolver } from '@hookform/resolvers/zod';
import {
  type CreateTaskInput,
  createTaskSchema,
  type Task,
  TASK_PRIORITIES,
  TASK_STATUSES,
  TASK_TITLE_MAX_LENGTH,
  type TaskFormValues,
} from '@task-manager/shared';
import { useForm } from 'react-hook-form';
import { PRIORITY_LABELS, STATUS_LABELS } from '@/entities/task/labels';
import { applyServerError } from '@/shared/lib/form-errors';
import { pickDirty } from '@/shared/lib/pick-dirty';
import { SelectField, TextAreaField, TextField } from '@/shared/ui/fields';
import { FormLayout } from '@/shared/ui/FormLayout';

interface TaskFormProps {
  /** Initial values; omit to create a new task. */
  task?: Task;
  submitLabel: string;
  cancelTo: string;
  /** `changes` holds only the fields the user edited. Rejections are shown in the form. */
  onSubmit: (values: CreateTaskInput, changes: Partial<CreateTaskInput>) => Promise<void>;
}

export function TaskForm({ task, submitLabel, cancelTo, onSubmit }: TaskFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm<TaskFormValues, unknown, CreateTaskInput>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: task?.title ?? '',
      description: task?.description ?? '',
      status: task?.status ?? 'TODO',
      priority: task?.priority ?? 'MEDIUM',
      dueDate: task?.dueDate ?? '',
    },
  });

  const submit = handleSubmit(async (values) => {
    try {
      await onSubmit(values, pickDirty(values, dirtyFields));
    } catch (error) {
      applyServerError(error, ['title', 'description', 'status', 'priority', 'dueDate'], setError);
    }
  });

  return (
    <FormLayout
      onSubmit={(event) => void submit(event)}
      submitLabel={submitLabel}
      isSubmitting={isSubmitting}
      cancelTo={cancelTo}
      error={errors.root?.message}
    >
      <TextField
        label="Title"
        required
        autoComplete="off"
        maxLength={TASK_TITLE_MAX_LENGTH}
        error={errors.title?.message}
        {...register('title')}
      />
      <TextAreaField
        label="Description"
        error={errors.description?.message}
        {...register('description')}
      />
      <div className="grid gap-5 sm:grid-cols-3">
        <SelectField label="Status" required error={errors.status?.message} {...register('status')}>
          {TASK_STATUSES.map((status) => (
            <option key={status} value={status}>
              {STATUS_LABELS[status]}
            </option>
          ))}
        </SelectField>
        <SelectField
          label="Priority"
          required
          error={errors.priority?.message}
          {...register('priority')}
        >
          {TASK_PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>
              {PRIORITY_LABELS[priority]}
            </option>
          ))}
        </SelectField>
        <TextField
          label="Due date"
          type="date"
          max="9999-12-31"
          error={errors.dueDate?.message}
          {...register('dueDate')}
        />
      </div>
    </FormLayout>
  );
}
