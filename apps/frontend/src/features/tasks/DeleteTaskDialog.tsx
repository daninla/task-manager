import type { Task } from '@task-manager/shared';
import { flushSync } from 'react-dom';
import { focusMain } from '@/shared/lib/focus';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { showToast } from '@/shared/ui/toast-store';
import { useDeleteTask } from './mutations';

export function DeleteTaskDialog({ task, onClose }: { task: Task; onClose: () => void }) {
  const deleteTask = useDeleteTask(task);

  const handleConfirm = async () => {
    try {
      await deleteTask.mutateAsync();
    } catch {
      return; // The dialog stays open and shows the mutation error.
    }
    // The page is inert until the modal dialog has actually closed.
    flushSync(onClose);
    showToast('success', 'Task deleted');
    // The button that opened the dialog is gone together with its row.
    focusMain();
  };

  return (
    <ConfirmDialog
      title="Delete task?"
      confirmLabel="Delete task"
      isPending={deleteTask.isPending}
      error={deleteTask.error?.message}
      onConfirm={() => void handleConfirm()}
      onClose={onClose}
    >
      <strong className="font-medium text-fg">{task.title}</strong> will be permanently deleted.
      This cannot be undone.
    </ConfirmDialog>
  );
}
