import { zodResolver } from '@hookform/resolvers/zod';
import {
  type CreateTaskInput,
  createTaskSchema,
  type Task,
  TASK_TITLE_MAX_LENGTH,
  type TaskFormValues,
} from '@task-manager/shared';
import { useForm } from 'react-hook-form';
import { useTaskOptions } from '@/entities/task/useTaskOptions';
import { describeError, describeFieldError, useMessages } from '@/shared/i18n';
import { applyServerError } from '@/shared/lib/form-errors';
import { pickDirty } from '@/shared/lib/pick-dirty';
import { TextAreaField, TextField } from '@/shared/ui/fields';
import { FormLayout } from '@/shared/ui/FormLayout';
import { SegmentedControl } from '@/shared/ui/SegmentedControl';

interface TaskFormProps {
  /** Initial values; omit to create a new task. */
  task?: Task;
  submitLabel: string;
  cancelTo: string;
  /** `changes` holds only the fields the user edited. Rejections are shown in the form. */
  onSubmit: (values: CreateTaskInput, changes: Partial<CreateTaskInput>) => Promise<void>;
}

export function TaskForm({ task, submitLabel, cancelTo, onSubmit }: TaskFormProps) {
  const t = useMessages();
  const { statusOptions, priorityOptions } = useTaskOptions();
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
      applyServerError(
        error,
        describeError(error, t),
        ['title', 'description', 'status', 'priority', 'dueDate'],
        setError,
      );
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
        label={t.tasks.name}
        required
        placeholder={t.tasks.namePlaceholder}
        autoComplete="off"
        maxLength={TASK_TITLE_MAX_LENGTH}
        error={describeFieldError(errors.title, t.tasks.name, t)}
        {...register('title')}
      />
      <TextAreaField
        label={t.common.description}
        placeholder={t.tasks.descriptionPlaceholder}
        error={describeFieldError(errors.description, t.common.description, t)}
        {...register('description')}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <SegmentedControl label={t.tasks.status} options={statusOptions} {...register('status')} />
        <SegmentedControl
          label={t.tasks.priority}
          options={priorityOptions}
          {...register('priority')}
        />
        <TextField
          label={t.tasks.dueDate}
          type="date"
          max="9999-12-31"
          error={describeFieldError(errors.dueDate, t.tasks.dueDate, t)}
          {...register('dueDate')}
        />
      </div>
    </FormLayout>
  );
}
