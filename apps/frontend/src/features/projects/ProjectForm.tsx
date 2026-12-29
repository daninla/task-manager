import { zodResolver } from '@hookform/resolvers/zod';
import {
  type CreateProjectInput,
  createProjectSchema,
  type Project,
  PROJECT_NAME_MAX_LENGTH,
  type ProjectFormValues,
} from '@task-manager/shared';
import { useForm } from 'react-hook-form';
import { applyServerError } from '../../shared/lib/form-errors';
import { pickDirty } from '../../shared/lib/pick-dirty';
import { TextAreaField, TextField } from '../../shared/ui/fields';
import { FormLayout } from '../../shared/ui/FormLayout';
import { useSaveProject } from './mutations';

interface ProjectFormProps {
  project?: Project;
  cancelTo: string;
  onSaved: (project: Project) => void;
}

export function ProjectForm({ project, cancelTo, onSaved }: ProjectFormProps) {
  const saveProject = useSaveProject(project?.id);
  const { register, handleSubmit, setError, formState } = useForm<
    ProjectFormValues,
    unknown,
    CreateProjectInput
  >({
    resolver: zodResolver(createProjectSchema),
    defaultValues: { name: project?.name ?? '', description: project?.description ?? '' },
  });
  const { errors, isSubmitting, dirtyFields, isDirty } = formState;

  const onSubmit = handleSubmit(async (input) => {
    try {
      if (project && !isDirty) {
        onSaved(project);
        return;
      }
      onSaved(await saveProject.mutateAsync(project ? pickDirty(input, dirtyFields) : input));
    } catch (error) {
      applyServerError(error, ['name', 'description'], setError);
    }
  });

  return (
    <FormLayout
      onSubmit={(event) => void onSubmit(event)}
      submitLabel={project ? 'Save changes' : 'Create project'}
      isSubmitting={isSubmitting}
      cancelTo={cancelTo}
      error={errors.root?.message}
    >
      <TextField
        label="Name"
        required
        autoComplete="off"
        maxLength={PROJECT_NAME_MAX_LENGTH}
        error={errors.name?.message}
        {...register('name')}
      />
      <TextAreaField
        label="Description"
        error={errors.description?.message}
        {...register('description')}
      />
    </FormLayout>
  );
}
