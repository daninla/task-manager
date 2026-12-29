import { useLocation, useNavigate } from 'react-router';
import { TaskForm } from '../features/tasks/TaskForm';
import { matchesFilters, useTaskFilters } from '../features/tasks/useTaskFilters';
import { showToast } from '../shared/ui/toast-store';
import { PageHeader } from './PageHeader';
import { ProjectBoundary } from './ProjectBoundary';

export function CreateTaskPage() {
  const navigate = useNavigate();
  const { search } = useLocation();
  const { filters } = useTaskFilters();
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
              onSaved={(task) => {
                showToast('success', 'Task created');
                // Drop filters that would hide the task the user has just added.
                void navigate(
                  matchesFilters(task, filters) ? projectUrl : `/projects/${project.id}`,
                );
              }}
            />
          </>
        );
      }}
    </ProjectBoundary>
  );
}
