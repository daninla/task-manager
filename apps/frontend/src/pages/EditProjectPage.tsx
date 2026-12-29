import { useNavigate } from 'react-router';
import { useCurrentProject } from '@/entities/project/current-project';
import { useUpdateProject } from '@/features/projects/mutations';
import { ProjectForm } from '@/features/projects/ProjectForm';
import { paths } from '@/shared/config/paths';
import { isEmpty } from '@/shared/lib/pick-dirty';
import { PageHeader } from '@/shared/ui/PageHeader';
import { showToast } from '@/shared/ui/toast-store';

export function EditProjectPage() {
  const navigate = useNavigate();
  const project = useCurrentProject();
  const updateProject = useUpdateProject(project.id);
  const projectPath = paths.project(project.id);

  return (
    <>
      <PageHeader title="Edit project" back={{ to: projectPath, label: project.name }} />
      <ProjectForm
        project={project}
        submitLabel="Save changes"
        cancelTo={projectPath}
        onSubmit={async (_values, changes) => {
          if (!isEmpty(changes)) {
            await updateProject.mutateAsync(changes);
            showToast('success', 'Project updated');
          }
          await navigate(projectPath);
        }}
      />
    </>
  );
}
