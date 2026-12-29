import { zodResolver } from '@hookform/resolvers/zod';
import {
  type CreateProjectInput,
  createProjectSchema,
  type Project,
  PROJECT_NAME_MAX_LENGTH,
  type ProjectFormValues,
} from '@task-manager/shared';
import { useForm } from 'react-hook-form';
import { applyServerError } from '@/shared/lib/form-errors';
import { pickDirty } from '@/shared/lib/pick-dirty';
import { TextAreaField, TextField } from '@/shared/ui/fields';
import { FormLayout } from '@/shared/ui/FormLayout';

interface ProjectFormProps {
  /** Initial values; omit to create a new project. */
  project?: Project;
  submitLabel: string;
  cancelTo: string;
  /** `changes` holds only the fields the user edited. Rejections are shown in the form. */
  onSubmit: (values: CreateProjectInput, changes: Partial<CreateProjectInput>) => Promise<void>;
}

export function ProjectForm({ project, submitLabel, cancelTo, onSubmit }: ProjectFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm<ProjectFormValues, unknown, CreateProjectInput>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: { name: project?.name ?? '', description: project?.description ?? '' },
  });

  const submit = handleSubmit(async (values) => {
    try {
      await onSubmit(values, pickDirty(values, dirtyFields));
    } catch (error) {
      applyServerError(error, ['name', 'description'], setError);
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
        label="Name"
        required
        placeholder="Website redesign"
        autoComplete="off"
        maxLength={PROJECT_NAME_MAX_LENGTH}
        error={errors.name?.message}
        {...register('name')}
      />
      <TextAreaField
        label="Description"
        placeholder="What is this project about?"
        error={errors.description?.message}
        {...register('description')}
      />
    </FormLayout>
  );
}
