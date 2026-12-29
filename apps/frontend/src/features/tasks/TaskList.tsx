import type { Task } from '@task-manager/shared';
import { useState } from 'react';
import { DeleteTaskDialog } from './DeleteTaskDialog';
import { TaskRow } from './TaskRow';

export function TaskList({ tasks }: { tasks: Task[] }) {
  // Owned by the list: the row of a deleted task disappears before the dialog is done.
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  return (
    <>
      <ul
        aria-label="Tasks"
        className="divide-y divide-line rounded-xl border border-line bg-canvas/40"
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
