import { Body, Controller, Delete, Get, HttpCode, Param, Patch } from '@nestjs/common';
import {
  type Task,
  type UpdateTaskInput,
  updateTaskSchema,
  type UpdateTaskStatusInput,
  updateTaskStatusSchema,
} from '@task-manager/shared';
import { uuidParam, ZodValidationPipe } from '../../../common/zod-validation.pipe.js';
import { TasksService } from '../services/tasks.service.js';

@Controller('tasks/:taskId')
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Get()
  get(@Param('taskId', uuidParam('taskId')) id: string): Promise<Task> {
    return this.tasks.get(id);
  }

  @Patch()
  update(
    @Param('taskId', uuidParam('taskId')) id: string,
    @Body(new ZodValidationPipe(updateTaskSchema)) input: UpdateTaskInput,
  ): Promise<Task> {
    return this.tasks.update(id, input);
  }

  @Patch('status')
  updateStatus(
    @Param('taskId', uuidParam('taskId')) id: string,
    @Body(new ZodValidationPipe(updateTaskStatusSchema)) input: UpdateTaskStatusInput,
  ): Promise<Task> {
    return this.tasks.update(id, input);
  }

  @Delete()
  @HttpCode(204)
  delete(@Param('taskId', uuidParam('taskId')) id: string): Promise<void> {
    return this.tasks.delete(id);
  }
}
