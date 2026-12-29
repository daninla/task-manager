import { Navigate } from 'react-router';
import { useProjects } from '@/entities/project/queries';
import { paths } from '@/shared/config/paths';
import { ButtonLink } from '@/shared/ui/Button';
import { ErrorMessage, LoadingRows, Message } from '@/shared/ui/feedback';
import { PlusIcon } from '@/shared/ui/icons';

export function HomePage() {
  const { data: projects, error, refetch } = useProjects();

  if (!projects) {
    return error ? (
      <ErrorMessage title="Could not load projects" error={error} onRetry={() => void refetch()} />
    ) : (
      <LoadingRows label="Loading projects" />
    );
  }
  const [firstProject] = projects;
  if (firstProject) {
    return <Navigate to={paths.project(firstProject.id)} replace />;
  }
  return (
    <>
      <title>Task Manager</title>
      <Message
        title="Create your first project"
        headingLevel={1}
        action={
          <ButtonLink to={paths.newProject} variant="primary">
            <PlusIcon />
            Create project
          </ButtonLink>
        }
      >
        Projects group related tasks. Add one to start planning your work.
      </Message>
    </>
  );
}
