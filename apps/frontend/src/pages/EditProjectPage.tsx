import { useNavigate } from 'react-router';
import { ProjectForm } from '../features/projects/ProjectForm';
import { showToast } from '../shared/ui/toast-store';
import { PageHeader } from './PageHeader';
import { ProjectBoundary } from './ProjectBoundary';

export function EditProjectPage() {
  const navigate = useNavigate();
  return (
    <ProjectBoundary>
      {(project) => {
        const projectUrl = `/projects/${project.id}`;
        return (
          <>
            <PageHeader title="Edit project" back={{ to: projectUrl, label: project.name }} />
            <ProjectForm
              key={project.id}
              project={project}
              cancelTo={projectUrl}
              onSaved={() => {
                showToast('success', 'Project updated');
                void navigate(projectUrl);
              }}
            />
          </>
        );
      }}
    </ProjectBoundary>
  );
}
