import type { Task } from '@task-manager/shared';
import { useLocation, useNavigate, useParams } from 'react-router';
import { useCurrentProject } from '@/entities/project/current-project';
import { useTask } from '@/entities/task/queries';
import { useUpdateTask } from '@/features/tasks/mutations';
import { TaskForm } from '@/features/tasks/TaskForm';
import { ApiError } from '@/shared/api/client';
import { paths } from '@/shared/config/paths';
import { isEmpty } from '@/shared/lib/pick-dirty';
import { ErrorMessage, LoadingRows } from '@/shared/ui/feedback';
import { NotFound } from '@/shared/ui/NotFound';
import { PageHeader } from '@/shared/ui/PageHeader';
import { showToast } from '@/shared/ui/toast-store';
import { useMessages } from '@/shared/i18n';

export function EditTaskPage() {
  const t = useMessages();
  const { taskId = '' } = useParams();
  const project = useCurrentProject();
  const { data: task, error, refetch } = useTask(taskId);

  if (task) {
    return task.projectId === project.id ? (
      <EditTask key={task.id} task={task} />
    ) : (
      <NotFound resource="task" />
    );
  }
  if (error instanceof ApiError && error.isClientError) {
    return <NotFound resource="task" />;
  }
  return error ? (
    <ErrorMessage title={t.tasks.loadOneFailed} error={error} onRetry={() => void refetch()} />
  ) : (
    <LoadingRows label={t.tasks.loadingOne} />
  );
}

function EditTask({ task }: { task: Task }) {
  const t = useMessages();
  const navigate = useNavigate();
  const { search } = useLocation();
  const project = useCurrentProject();
  const updateTask = useUpdateTask(task);
  const listPath = paths.project(project.id, search);

  return (
    <>
      <PageHeader title={t.tasks.edit} back={{ to: listPath, label: project.name }} />
      <TaskForm
        task={task}
        submitLabel={t.common.saveChanges}
        cancelTo={listPath}
        onSubmit={async (_values, changes) => {
          if (!isEmpty(changes)) {
            await updateTask.mutateAsync(changes);
            showToast('success', t.tasks.updated);
          }
          await navigate(listPath);
        }}
      />
    </>
  );
}
