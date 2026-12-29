import type { Task } from '@task-manager/shared';
import { Link, useLocation } from 'react-router';
import { DueDate } from '@/entities/task/DueDate';
import { PriorityLabel } from '@/entities/task/PriorityLabel';
import { paths } from '@/shared/config/paths';
import { useMessages } from '@/shared/i18n';
import { IconButton, IconButtonLink } from '@/shared/ui/Button';
import { PencilIcon, TrashIcon } from '@/shared/ui/icons';
import { StatusSelect } from './StatusSelect';

export function TaskRow({ task, onDelete }: { task: Task; onDelete: () => void }) {
  const t = useMessages();
  // Carries the active filters to the task pages and back.
  const { search } = useLocation();
  const editPath = paths.editTask(task.projectId, task.id, search);

  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 px-2 py-2 transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-raised/60 md:grid-cols-[auto_1fr_5.5rem_13rem_auto]">
      <Link
        to={paths.task(task.projectId, task.id, search)}
        className={`min-w-0 rounded px-2 font-medium [overflow-wrap:anywhere] underline-offset-4 hover:underline md:order-2 md:px-0 ${
          task.status === 'DONE' ? 'text-muted line-through decoration-line-strong' : ''
        }`}
      >
        {task.title}
      </Link>
      <div className="flex md:order-5">
        <IconButtonLink to={editPath} label={t.tasks.editNamed(task.title)}>
          <PencilIcon />
        </IconButtonLink>
        <IconButton label={t.tasks.deleteNamed(task.title)} onClick={onDelete}>
          <TrashIcon />
        </IconButton>
      </div>
      <div className="col-span-2 flex flex-wrap items-center gap-x-1 gap-y-1 text-ui md:contents">
        <span className="flex md:order-1">
          <StatusSelect task={task} />
        </span>
        <span className="flex pl-2 md:order-3 md:pl-0">
          <PriorityLabel priority={task.priority} />
        </span>
        <span className="flex pl-2 md:order-4 md:pl-0">
          <DueDate task={task} />
        </span>
      </div>
    </li>
  );
}
