import type { Project } from '@task-manager/shared';
import { useState } from 'react';
import { Button } from '@/shared/ui/Button';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { TrashIcon } from '@/shared/ui/icons';
import { useDeleteProject } from './mutations';
import { useMessages } from '@/shared/i18n';

interface DeleteProjectButtonProps {
  project: Project;
  onDeleted: () => void;
}

export function DeleteProjectButton({ project, onDeleted }: DeleteProjectButtonProps) {
  const t = useMessages();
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
      <Button variant="ghost" onClick={() => setIsOpen(true)}>
        <TrashIcon />
        {t.common.delete}
      </Button>
      {isOpen && (
        <ConfirmDialog
          title={t.projects.deleteTitle}
          confirmLabel={t.projects.deleteConfirm}
          isPending={deleteProject.isPending}
          error={deleteProject.error}
          onConfirm={() => void handleConfirm()}
          onClose={() => {
            deleteProject.reset();
            setIsOpen(false);
          }}
        >
          <strong className="font-medium text-fg">{project.name}</strong> {t.projects.deleteWarning}
        </ConfirmDialog>
      )}
    </>
  );
}
