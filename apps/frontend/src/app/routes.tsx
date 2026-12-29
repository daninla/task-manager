import type { RouteObject } from 'react-router';
import { CreateProjectPage } from '../pages/CreateProjectPage';
import { CreateTaskPage } from '../pages/CreateTaskPage';
import { EditProjectPage } from '../pages/EditProjectPage';
import { EditTaskPage } from '../pages/EditTaskPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ProjectPage } from '../pages/ProjectPage';
import { UnexpectedErrorPage } from '../pages/UnexpectedErrorPage';
import { AppShell } from './AppShell';

export const routes: RouteObject[] = [
  {
    element: <AppShell />,
    errorElement: <UnexpectedErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'projects/new', element: <CreateProjectPage /> },
      { path: 'projects/:projectId', element: <ProjectPage /> },
      { path: 'projects/:projectId/edit', element: <EditProjectPage /> },
      { path: 'projects/:projectId/tasks/new', element: <CreateTaskPage /> },
      { path: 'projects/:projectId/tasks/:taskId/edit', element: <EditTaskPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
