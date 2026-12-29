import type { Task } from '@task-manager/shared';
import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { DueDate, PriorityLabel } from '../../entities/task/display';
import { iconButtonClass } from '../../shared/ui/button-styles';
import { PencilIcon, TrashIcon } from '../../shared/ui/icons';
import { DeleteTaskDialog } from './DeleteTaskDialog';
import { StatusSelect } from './StatusSelect';

export function TaskList({ tasks }: { tasks: Task[] }) {
  // Owned by the list: the row of a deleted task disappears before the dialog is done.
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  return (
    <>
      <ul
        aria-label="Tasks"
        className="divide-y divide-line rounded-lg border border-line bg-surface"
      >
        {tasks.map((task) => (
          <TaskRow key={task.id} task={task} onDelete={() => setTaskToDelete(task)} />
        ))}
      </ul>
      {taskToDelete && (
        <DeleteTaskDialog task={taskToDelete} onClose={() => setTaskToDelete(null)} />
      )}
    </>
  );
}

function TaskRow({ task, onDelete }: { task: Task; onDelete: () => void }) {
  // Carries the active filters to the edit page and back.
  const { search } = useLocation();
  const editUrl = `/projects/${task.projectId}/tasks/${task.id}/edit${search}`;

  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 px-2 py-1.5 transition-colors hover:bg-raised/50 md:grid-cols-[auto_1fr_5.5rem_11.5rem_auto]">
      <Link
        to={editUrl}
        className={`min-w-0 rounded px-2 font-medium [overflow-wrap:anywhere] hover:underline md:order-2 md:px-0 ${
          task.status === 'DONE' ? 'text-muted' : ''
        }`}
      >
        {task.title}
      </Link>
      <div className="flex md:order-5">
        <Link to={editUrl} className={iconButtonClass} aria-label={`Edit ${task.title}`}>
          <PencilIcon />
        </Link>
        <button
          type="button"
          className={iconButtonClass}
          aria-label={`Delete ${task.title}`}
          onClick={onDelete}
        >
          <TrashIcon />
        </button>
      </div>
      <div className="col-span-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] md:contents">
        <span className="flex md:order-1">
          <StatusSelect task={task} />
        </span>
        <span className="flex md:order-3">
          <PriorityLabel priority={task.priority} />
        </span>
        <span className="flex md:order-4">
          <DueDate task={task} />
        </span>
      </div>
    </li>
  );
}
