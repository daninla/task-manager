import { useLocation } from 'react-router';
import { useCurrentProject } from '@/entities/project/current-project';
import { TaskDetails } from '@/features/tasks/TaskDetails';
import { paths } from '@/shared/config/paths';
import { useMessages } from '@/shared/i18n';
import { ButtonLink } from '@/shared/ui/Button';
import { PencilIcon } from '@/shared/ui/icons';
import { PageHeader } from '@/shared/ui/PageHeader';
import { TaskLoader } from './TaskLoader';

export function TaskPage() {
  const t = useMessages();
  const { search } = useLocation();
  const project = useCurrentProject();

  return (
    <TaskLoader>
      {(task) => (
        <>
          <PageHeader
            title={task.title}
            back={{ to: paths.project(project.id, search), label: project.name }}
            action={
              <ButtonLink
                to={paths.editTask(project.id, task.id, search)}
                state={{ fromTask: true }}
                variant="ghost"
              >
                <PencilIcon />
                {t.common.edit}
              </ButtonLink>
            }
          />
          <TaskDetails task={task} />
        </>
      )}
    </TaskLoader>
  );
}
