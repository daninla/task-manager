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
import { PRIORITY_LABELS, STATUS_LABELS } from '../../entities/task/labels';
import { applyServerError } from '../../shared/lib/form-errors';
import { pickDirty } from '../../shared/lib/pick-dirty';
import { SelectField, TextAreaField, TextField } from '../../shared/ui/fields';
import { FormLayout } from '../../shared/ui/FormLayout';
import { useSaveTask } from './mutations';

interface TaskFormProps {
  projectId: string;
  task?: Task;
  cancelTo: string;
  onSaved: (task: Task) => void;
}

export function TaskForm({ projectId, task, cancelTo, onSaved }: TaskFormProps) {
  const saveTask = useSaveTask(projectId, task?.id);
  const { register, handleSubmit, setError, formState } = useForm<
    TaskFormValues,
    unknown,
    CreateTaskInput
  >({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: task?.title ?? '',
      description: task?.description ?? '',
      status: task?.status ?? 'TODO',
      priority: task?.priority ?? 'MEDIUM',
      dueDate: task?.dueDate ?? '',
    },
  });
  const { errors, isSubmitting, dirtyFields, isDirty } = formState;

  const onSubmit = handleSubmit(async (input) => {
    try {
      if (task && !isDirty) {
        onSaved(task);
        return;
      }
      onSaved(await saveTask.mutateAsync(task ? pickDirty(input, dirtyFields) : input));
    } catch (error) {
      applyServerError(error, ['title', 'description', 'status', 'priority', 'dueDate'], setError);
    }
  });

  return (
    <FormLayout
      onSubmit={(event) => void onSubmit(event)}
      submitLabel={task ? 'Save changes' : 'Create task'}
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
