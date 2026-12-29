import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateTaskInput, Task, TaskFilters, UpdateTaskInput } from '@task-manager/shared';
import { formatCalendarDate } from '../../../common/calendar-date.js';
import type { Task as TaskRecord } from '../../../generated/prisma/client.js';
import { ProjectsService } from '../../projects/services/projects.service.js';
import { TasksRepository } from '../repositories/tasks.repository.js';

@Injectable()
export class TasksService {
  constructor(
    private readonly tasksRepository: TasksRepository,
    private readonly projectsService: ProjectsService,
  ) {}

  async listByProject(projectId: string, filters: TaskFilters): Promise<Task[]> {
    // Distinguishes an unknown project (404) from a project without matching tasks.
    await this.projectsService.get(projectId);
    return (await this.tasksRepository.findByProject(projectId, filters)).map(toTask);
  }

  async create(projectId: string, input: CreateTaskInput): Promise<Task> {
    const task = await this.tasksRepository.create(projectId, input);
    if (!task) {
      throw new NotFoundException('Project not found');
    }
    return toTask(task);
  }

  async get(id: string): Promise<Task> {
    return toTask(requireTask(await this.tasksRepository.findById(id)));
  }

  async update(id: string, input: UpdateTaskInput): Promise<Task> {
    return toTask(requireTask(await this.tasksRepository.update(id, input)));
  }

  async delete(id: string): Promise<void> {
    if (!(await this.tasksRepository.delete(id))) {
      throw taskNotFound();
    }
  }
}

const taskNotFound = () => new NotFoundException('Task not found');

function requireTask(task: TaskRecord | null): TaskRecord {
  if (!task) {
    throw taskNotFound();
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
