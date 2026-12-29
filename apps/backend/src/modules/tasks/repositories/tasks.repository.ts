import { Injectable } from '@nestjs/common';
import type { CreateTaskInput, TaskFilters, UpdateTaskInput } from '@task-manager/shared';
import { parseCalendarDate } from '../../../common/calendar-date.js';
import {
  FOREIGN_KEY_VIOLATION,
  nullOnPrismaError,
  RECORD_NOT_FOUND,
} from '../../../database/prisma-errors.js';
import { PrismaService } from '../../../database/prisma.service.js';
import type { Task } from '../../../generated/prisma/client.js';

@Injectable()
export class TasksRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByProject(projectId: string, filters: TaskFilters): Promise<Task[]> {
    return this.prisma.task.findMany({
      where: { projectId, status: filters.status, priority: filters.priority },
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
    });
  }

  findById(id: string): Promise<Task | null> {
    return this.prisma.task.findUnique({ where: { id } });
  }

  /** Resolves to `null` when the project does not exist. */
  create(projectId: string, { dueDate, ...fields }: CreateTaskInput): Promise<Task | null> {
    return nullOnPrismaError(
      this.prisma.task.create({
        data: { ...fields, projectId, dueDate: toDueDateColumn(dueDate) },
      }),
      FOREIGN_KEY_VIOLATION,
    );
  }

  /** Resolves to `null` when the task does not exist. */
  update(id: string, { dueDate, ...fields }: UpdateTaskInput): Promise<Task | null> {
    return nullOnPrismaError(
      this.prisma.task.update({
        where: { id },
        data: { ...fields, dueDate: toDueDateColumn(dueDate) },
      }),
      RECORD_NOT_FOUND,
    );
  }

  async delete(id: string): Promise<boolean> {
    const { count } = await this.prisma.task.deleteMany({ where: { id } });
    return count > 0;
  }
}

/** Keeps `undefined` (leave unchanged) distinct from `null` (clear the date). */
const toDueDateColumn = (dueDate: string | null | undefined) =>
  dueDate ? parseCalendarDate(dueDate) : (dueDate as null | undefined);
