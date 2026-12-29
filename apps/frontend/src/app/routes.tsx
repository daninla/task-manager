import type { RouteObject } from 'react-router';
import { CreateProjectPage } from '@/pages/CreateProjectPage';
import { CreateTaskPage } from '@/pages/CreateTaskPage';
import { EditProjectPage } from '@/pages/EditProjectPage';
import { EditTaskPage } from '@/pages/EditTaskPage';
import { HomePage } from '@/pages/HomePage';
import { ProjectLayout } from '@/pages/ProjectLayout';
import { ProjectPage } from '@/pages/ProjectPage';
import { TaskPage } from '@/pages/TaskPage';
import { UnexpectedErrorPage } from '@/pages/UnexpectedErrorPage';
import { NotFound } from '@/shared/ui/NotFound';
import { AppShell } from './AppShell';

/** Keep in step with `shared/config/paths.ts`, which builds the links to these routes. */
export const routes: RouteObject[] = [
  {
    element: <AppShell />,
    errorElement: <UnexpectedErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'projects/new', element: <CreateProjectPage /> },
      {
        path: 'projects/:projectId',
        element: <ProjectLayout />,
        children: [
          { index: true, element: <ProjectPage /> },
          { path: 'edit', element: <EditProjectPage /> },
          { path: 'tasks/new', element: <CreateTaskPage /> },
          { path: 'tasks/:taskId', element: <TaskPage /> },
          { path: 'tasks/:taskId/edit', element: <EditTaskPage /> },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
];
