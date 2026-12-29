import { useLocation, useNavigate } from 'react-router';
import { useCurrentProject } from '@/entities/project/current-project';
import { useCreateTask } from '@/features/tasks/mutations';
import { TaskForm } from '@/features/tasks/TaskForm';
import { matchesFilters, useTaskFilters } from '@/features/tasks/useTaskFilters';
import { paths } from '@/shared/config/paths';
import { PageHeader } from '@/shared/ui/PageHeader';
import { showToast } from '@/shared/ui/toast-store';
import { useMessages } from '@/shared/i18n';

export function CreateTaskPage() {
  const t = useMessages();
  const navigate = useNavigate();
  const { search } = useLocation();
  const { filters } = useTaskFilters();
  const project = useCurrentProject();
  const createTask = useCreateTask(project.id);
  const filteredListPath = paths.project(project.id, search);

  return (
    <>
      <PageHeader title={t.tasks.new} back={{ to: filteredListPath, label: project.name }} />
      <TaskForm
        submitLabel={t.tasks.create}
        cancelTo={filteredListPath}
        onSubmit={async (values) => {
          const task = await createTask.mutateAsync(values);
          showToast('success', t.tasks.created);
          // Drop filters that would hide the task the user has just added.
          await navigate(
            matchesFilters(task, filters) ? filteredListPath : paths.project(project.id),
          );
        }}
      />
    </>
  );
}
