import { useLocation, useNavigate } from 'react-router';
import { TaskForm } from '../features/tasks/TaskForm';
import { showToast } from '../shared/ui/toast-store';
import { PageHeader } from './PageHeader';
import { ProjectBoundary } from './ProjectBoundary';

export function CreateTaskPage() {
  const navigate = useNavigate();
  const { search } = useLocation();
  return (
    <ProjectBoundary>
      {(project) => {
        const projectUrl = `/projects/${project.id}${search}`;
        return (
          <>
            <PageHeader title="New task" back={{ to: projectUrl, label: project.name }} />
            <TaskForm
              projectId={project.id}
              cancelTo={projectUrl}
              onSaved={() => {
                showToast('success', 'Task created');
                void navigate(projectUrl);
              }}
            />
          </>
        );
      }}
    </ProjectBoundary>
  );
}
