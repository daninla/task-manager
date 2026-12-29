/** Every in-app URL is built here, so renaming a route is a one-file change. */
export const paths = {
  home: '/',
  newProject: '/projects/new',
  project: (projectId: string, search = '') => `/projects/${projectId}${search}`,
  editProject: (projectId: string) => `/projects/${projectId}/edit`,
  newTask: (projectId: string, search = '') => `/projects/${projectId}/tasks/new${search}`,
  task: (projectId: string, taskId: string, search = '') =>
    `/projects/${projectId}/tasks/${taskId}${search}`,
  editTask: (projectId: string, taskId: string, search = '') =>
    `/projects/${projectId}/tasks/${taskId}/edit${search}`,
};
