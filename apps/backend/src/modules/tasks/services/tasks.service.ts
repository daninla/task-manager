import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateTaskInput, Task, TaskFilters, UpdateTaskInput } from '@task-manager/shared';
import { formatCalendarDate } from '../../../common/calendar-date.js';
import type { Task as TaskRecord } from '../../../generated/prisma/client.js';
import { ProjectsService } from '../../projects/services/projects.service.js';
import { TasksRepository } from '../repositories/tasks.repository.js';

@Injectable()
export class TasksService {
  constructor(
    private readonly tasks: TasksRepository,
    private readonly projects: ProjectsService,
  ) {}

  async listByProject(projectId: string, filters: TaskFilters): Promise<Task[]> {
    // Distinguishes an unknown project (404) from a project without matching tasks.
    await this.projects.get(projectId);
    return (await this.tasks.findByProject(projectId, filters)).map(toTask);
  }

  async create(projectId: string, input: CreateTaskInput): Promise<Task> {
    return toTask(assertFound(await this.tasks.create(projectId, input), 'Project'));
  }

  async get(id: string): Promise<Task> {
    return toTask(assertFound(await this.tasks.findById(id), 'Task'));
  }

  async update(id: string, input: UpdateTaskInput): Promise<Task> {
    return toTask(assertFound(await this.tasks.update(id, input), 'Task'));
  }

  async delete(id: string): Promise<void> {
    if (!(await this.tasks.delete(id))) {
      throw new NotFoundException('Task not found');
    }
  }
}

function assertFound(task: TaskRecord | null, missing: 'Project' | 'Task'): TaskRecord {
  if (!task) {
    throw new NotFoundException(`${missing} not found`);
  }
  return task;
}

function toTask(record: TaskRecord): Task {
  return {
    id: record.id,
    projectId: record.projectId,
    title: record.title,
    description: record.description,
    status: record.status,
    priority: record.priority,
    dueDate: record.dueDate && formatCalendarDate(record.dueDate),
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };
}
