import type { Project } from '@task-manager/shared';
import { useLocation, useNavigate, useParams } from 'react-router';
import { useTask } from '../entities/task/queries';
import { TaskForm } from '../features/tasks/TaskForm';
import { ApiError } from '../shared/api/client';
import { ErrorMessage, LoadingRows } from '../shared/ui/states';
import { showToast } from '../shared/ui/toast-store';
import { NotFoundPage } from './NotFoundPage';
import { PageHeader } from './PageHeader';
import { ProjectBoundary } from './ProjectBoundary';

export function EditTaskPage() {
  const { taskId = '' } = useParams();
  return (
    <ProjectBoundary>
      {(project) => <EditTask key={taskId} project={project} taskId={taskId} />}
    </ProjectBoundary>
  );
}

function EditTask({ project, taskId }: { project: Project; taskId: string }) {
  const navigate = useNavigate();
  const { search } = useLocation();
  const { data: task, error, refetch } = useTask(taskId);
  const projectUrl = `/projects/${project.id}${search}`;

  if (!task) {
    if (error instanceof ApiError && error.isClientError) {
      return <NotFoundPage resource="Task" />;
    }
    return error ? (
      <ErrorMessage title="Could not load the task" error={error} onRetry={() => void refetch()} />
    ) : (
      <LoadingRows label="Loading task" />
    );
  }
  if (task.projectId !== project.id) {
    return <NotFoundPage resource="Task" />;
  }
  return (
    <>
      <PageHeader title="Edit task" back={{ to: projectUrl, label: project.name }} />
      <TaskForm
        projectId={project.id}
        task={task}
        cancelTo={projectUrl}
        onSaved={() => {
          showToast('success', 'Task updated');
          void navigate(projectUrl);
        }}
      />
    </>
  );
}
