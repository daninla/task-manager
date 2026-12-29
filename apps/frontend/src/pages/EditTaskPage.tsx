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

export function EditTaskPage() {
  const { taskId = '' } = useParams();
  const project = useCurrentProject();
  const { data: task, error, refetch } = useTask(taskId);

  if (task) {
    return task.projectId === project.id ? (
      <EditTask key={task.id} task={task} />
    ) : (
      <NotFound resource="Task" />
    );
  }
  if (error instanceof ApiError && error.isClientError) {
    return <NotFound resource="Task" />;
  }
  return error ? (
    <ErrorMessage title="Could not load the task" error={error} onRetry={() => void refetch()} />
  ) : (
    <LoadingRows label="Loading task" />
  );
}

function EditTask({ task }: { task: Task }) {
  const navigate = useNavigate();
  const { search } = useLocation();
  const project = useCurrentProject();
  const updateTask = useUpdateTask(task);
  const listPath = paths.project(project.id, search);

  return (
    <>
      <PageHeader title="Edit task" back={{ to: listPath, label: project.name }} />
      <TaskForm
        task={task}
        submitLabel="Save changes"
        cancelTo={listPath}
        onSubmit={async (_values, changes) => {
          if (!isEmpty(changes)) {
            await updateTask.mutateAsync(changes);
            showToast('success', 'Task updated');
          }
          await navigate(listPath);
        }}
      />
    </>
  );
}
