import { z } from 'zod';
import {
  EMPTY_UPDATE_MESSAGE,
  hasAtLeastOneField,
  optionalDescription,
  requiredText,
} from './common.js';

export const PROJECT_NAME_MAX_LENGTH = 120;

export const createProjectSchema = z.strictObject({
  name: requiredText('Name', PROJECT_NAME_MAX_LENGTH),
  description: optionalDescription,
});

export const updateProjectSchema = createProjectSchema
  .partial()
  .refine(hasAtLeastOneField, EMPTY_UPDATE_MESSAGE);

export type ProjectFormValues = z.input<typeof createProjectSchema>;
export type CreateProjectInput = z.output<typeof createProjectSchema>;
export type UpdateProjectInput = z.output<typeof updateProjectSchema>;

export interface Project {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}
