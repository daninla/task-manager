import { useNavigate } from 'react-router';
import { ProjectForm } from '../features/projects/ProjectForm';
import { showToast } from '../shared/ui/toast-store';
import { PageHeader } from './PageHeader';

export function CreateProjectPage() {
  const navigate = useNavigate();
  return (
    <>
      <PageHeader title="New project" />
      <ProjectForm
        cancelTo="/"
        onSaved={(project) => {
          showToast('success', 'Project created');
          void navigate(`/projects/${project.id}`);
        }}
      />
    </>
  );
}
