import type { Project } from '@task-manager/shared';
import { useOutletContext } from 'react-router';

/** The project from the URL. Available on every route nested in `ProjectLayout`. */
export const useCurrentProject = () => useOutletContext<Project>();
