import type { Task } from '@task-manager/shared';
import { useLocation, useNavigate } from 'react-router';
import { useCurrentProject } from '@/entities/project/current-project';
import { useUpdateTask } from '@/features/tasks/mutations';
import { TaskForm } from '@/features/tasks/TaskForm';
import { paths } from '@/shared/config/paths';
import { useMessages } from '@/shared/i18n';
import { isEmpty } from '@/shared/lib/pick-dirty';
import { PageHeader } from '@/shared/ui/PageHeader';
import { showToast } from '@/shared/ui/toast-store';
import { TaskLoader } from './TaskLoader';

export function EditTaskPage() {
  return <TaskLoader>{(task) => <EditTask key={task.id} task={task} />}</TaskLoader>;
}

function EditTask({ task }: { task: Task }) {
  const t = useMessages();
  const navigate = useNavigate();
  const { search, state } = useLocation();
  const project = useCurrentProject();
  const updateTask = useUpdateTask(task);

  // Back to where the pencil was clicked: the task page or the list.
  const fromTask = (state as { fromTask?: boolean } | null)?.fromTask;
  const back = fromTask
    ? { to: paths.task(project.id, task.id, search), label: task.title }
    : { to: paths.project(project.id, search), label: project.name };

  return (
    <>
      <PageHeader title={t.tasks.edit} back={back} />
      <TaskForm
        task={task}
        submitLabel={t.common.saveChanges}
        cancelTo={back.to}
        onSubmit={async (_values, changes) => {
          if (!isEmpty(changes)) {
            await updateTask.mutateAsync(changes);
            showToast('success', t.tasks.updated);
          }
          await navigate(back.to);
        }}
      />
    </>
  );
}
