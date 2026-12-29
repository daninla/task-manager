import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import {
  type CreateTaskInput,
  createTaskSchema,
  type Task,
  type TaskFilters,
  taskFiltersSchema,
} from '@task-manager/shared';
import { uuidParam, ZodValidationPipe } from '../../../common/zod-validation.pipe.js';
import { TasksService } from '../services/tasks.service.js';

@Controller('projects/:projectId/tasks')
export class ProjectTasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  list(
    @Param('projectId', uuidParam('projectId')) projectId: string,
    @Query(new ZodValidationPipe(taskFiltersSchema)) filters: TaskFilters,
  ): Promise<Task[]> {
    return this.tasksService.listByProject(projectId, filters);
  }

  @Post()
  create(
    @Param('projectId', uuidParam('projectId')) projectId: string,
    @Body(new ZodValidationPipe(createTaskSchema)) input: CreateTaskInput,
  ): Promise<Task> {
    return this.tasksService.create(projectId, input);
  }
}
