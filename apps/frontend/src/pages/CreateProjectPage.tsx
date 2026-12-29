import { useNavigate } from 'react-router';
import { useCreateProject } from '@/features/projects/mutations';
import { ProjectForm } from '@/features/projects/ProjectForm';
import { paths } from '@/shared/config/paths';
import { PageHeader } from '@/shared/ui/PageHeader';
import { showToast } from '@/shared/ui/toast-store';
import { useMessages } from '@/shared/i18n';

export function CreateProjectPage() {
  const t = useMessages();
  const navigate = useNavigate();
  const createProject = useCreateProject();

  return (
    <>
      <PageHeader title={t.projects.new} />
      <ProjectForm
        submitLabel={t.projects.create}
        cancelTo={paths.home}
        onSubmit={async (values) => {
          const project = await createProject.mutateAsync(values);
          showToast('success', t.projects.created);
          await navigate(paths.project(project.id));
        }}
      />
    </>
  );
}
