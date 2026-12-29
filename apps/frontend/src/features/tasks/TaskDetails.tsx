import type { Task } from '@task-manager/shared';
import type { ReactNode } from 'react';
import { DueDate } from '@/entities/task/DueDate';
import { PriorityLabel } from '@/entities/task/PriorityLabel';
import { useMessages } from '@/shared/i18n';
import { StatusSelect } from './StatusSelect';

/** Read-only view of a task; only the status can be changed here. */
export function TaskDetails({ task }: { task: Task }) {
  const t = useMessages();
  return (
    <div className="flex flex-col gap-8">
      <dl className="grid gap-x-6 gap-y-4 rounded-xl border border-line bg-canvas/40 px-5 py-4 sm:grid-cols-3">
        <Detail label={t.tasks.status}>
          <span className="-ml-2">
            <StatusSelect task={task} />
          </span>
        </Detail>
        <Detail label={t.tasks.priority}>
          <PriorityLabel priority={task.priority} />
        </Detail>
        <Detail label={t.tasks.dueDate}>
          <DueDate task={task} />
        </Detail>
      </dl>
      <section aria-labelledby="description-heading">
        <h2 id="description-heading" className="mb-2 text-base font-semibold">
          {t.common.description}
        </h2>
        <p
          className={`max-w-2xl leading-relaxed whitespace-pre-line [overflow-wrap:anywhere] ${
            task.description ? '' : 'text-muted'
          }`}
        >
          {task.description ?? t.tasks.noDescription}
        </p>
      </section>
    </div>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="text-ui">
      <dt className="text-xs font-medium text-muted">{label}</dt>
      <dd className="mt-1 flex min-h-8 items-center">{children}</dd>
    </div>
  );
}
