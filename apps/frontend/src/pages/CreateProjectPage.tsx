import { useNavigate } from 'react-router';
import { useCreateProject } from '@/features/projects/mutations';
import { ProjectForm } from '@/features/projects/ProjectForm';
import { paths } from '@/shared/config/paths';
import { PageHeader } from '@/shared/ui/PageHeader';
import { showToast } from '@/shared/ui/toast-store';

export function CreateProjectPage() {
  const navigate = useNavigate();
  const createProject = useCreateProject();

  return (
    <>
      <PageHeader title="New project" />
      <ProjectForm
        submitLabel="Create project"
        cancelTo={paths.home}
        onSubmit={async (values) => {
          const project = await createProject.mutateAsync(values);
          showToast('success', 'Project created');
          await navigate(paths.project(project.id));
        }}
      />
    </>
  );
}
