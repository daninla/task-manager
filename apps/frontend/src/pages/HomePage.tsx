import { Link, Navigate } from 'react-router';
import { useProjects } from '../entities/project/queries';
import { buttonClass } from '../shared/ui/button-styles';
import { PlusIcon } from '../shared/ui/icons';
import { ErrorMessage, LoadingRows, Message } from '../shared/ui/states';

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
    return <Navigate to={`/projects/${firstProject.id}`} replace />;
  }
  return (
    <>
      <title>Task Manager</title>
      <Message
        title="Create your first project"
        headingLevel={1}
        action={
          <Link to="/projects/new" className={buttonClass.primary}>
            <PlusIcon />
            Create project
          </Link>
        }
      >
        Projects group related tasks. Add one to start planning your work.
      </Message>
    </>
  );
}
