import { zodResolver } from '@hookform/resolvers/zod';
import {
  type CreateTaskInput,
  createTaskSchema,
  type Task,
  TASK_TITLE_MAX_LENGTH,
  type TaskFormValues,
} from '@task-manager/shared';
import { useForm } from 'react-hook-form';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '@/entities/task/options';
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
        placeholder="What needs to be done?"
        autoComplete="off"
        maxLength={TASK_TITLE_MAX_LENGTH}
        error={errors.title?.message}
        {...register('title')}
      />
      <TextAreaField
        label="Description"
        placeholder="Add context, links or acceptance criteria"
        error={errors.description?.message}
        {...register('description')}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <SegmentedControl label="Status" options={STATUS_OPTIONS} {...register('status')} />
        <SegmentedControl label="Priority" options={PRIORITY_OPTIONS} {...register('priority')} />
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
