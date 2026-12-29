import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post } from '@nestjs/common';
import {
  type CreateProjectInput,
  createProjectSchema,
  type Project,
  type UpdateProjectInput,
  updateProjectSchema,
} from '@task-manager/shared';
import { uuidParam, ZodValidationPipe } from '../../../common/zod-validation.pipe.js';
import { ProjectsService } from '../services/projects.service.js';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Get()
  list(): Promise<Project[]> {
    return this.projects.list();
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(createProjectSchema)) input: CreateProjectInput,
  ): Promise<Project> {
    return this.projects.create(input);
  }

  @Get(':projectId')
  get(@Param('projectId', uuidParam('projectId')) id: string): Promise<Project> {
    return this.projects.get(id);
  }

  @Patch(':projectId')
  update(
    @Param('projectId', uuidParam('projectId')) id: string,
    @Body(new ZodValidationPipe(updateProjectSchema)) input: UpdateProjectInput,
  ): Promise<Project> {
    return this.projects.update(id, input);
  }

  @Delete(':projectId')
  @HttpCode(204)
  delete(@Param('projectId', uuidParam('projectId')) id: string): Promise<void> {
    return this.projects.delete(id);
  }
}
