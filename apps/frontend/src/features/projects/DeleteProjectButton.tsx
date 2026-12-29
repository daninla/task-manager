import type { Project } from '@task-manager/shared';
import { useState } from 'react';
import { buttonClass } from '../../shared/ui/button-styles';
import { ConfirmDialog } from '../../shared/ui/ConfirmDialog';
import { TrashIcon } from '../../shared/ui/icons';
import { useDeleteProject } from './mutations';

interface DeleteProjectButtonProps {
  project: Project;
  onDeleted: () => void;
}

export function DeleteProjectButton({ project, onDeleted }: DeleteProjectButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const deleteProject = useDeleteProject(project.id);

  const handleConfirm = async () => {
    try {
      await deleteProject.mutateAsync();
      onDeleted();
    } catch {
      // The dialog stays open and shows the mutation error.
    }
  };

  return (
    <>
      <button type="button" className={buttonClass.secondary} onClick={() => setIsOpen(true)}>
        <TrashIcon />
        Delete
      </button>
      {isOpen && (
        <ConfirmDialog
          title="Delete project?"
          confirmLabel="Delete project"
          isPending={deleteProject.isPending}
          error={deleteProject.error?.message}
          onConfirm={() => void handleConfirm()}
          onClose={() => {
            deleteProject.reset();
            setIsOpen(false);
          }}
        >
          <strong className="font-medium text-fg">{project.name}</strong> and all of its tasks will
          be permanently deleted. This cannot be undone.
        </ConfirmDialog>
      )}
    </>
  );
}
