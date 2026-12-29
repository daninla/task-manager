import { Injectable } from '@nestjs/common';
import type { CreateProjectInput, UpdateProjectInput } from '@task-manager/shared';
import { nullOnPrismaError, RECORD_NOT_FOUND } from '../../../database/prisma-errors.js';
import { PrismaService } from '../../../database/prisma.service.js';
import type { Project } from '../../../generated/prisma/client.js';

@Injectable()
export class ProjectsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<Project[]> {
    return this.prisma.project.findMany({ orderBy: [{ createdAt: 'asc' }, { id: 'asc' }] });
  }

  findById(id: string): Promise<Project | null> {
    return this.prisma.project.findUnique({ where: { id } });
  }

  create(data: CreateProjectInput): Promise<Project> {
    return this.prisma.project.create({ data });
  }

  /** Resolves to `null` when the project does not exist. */
  update(id: string, data: UpdateProjectInput): Promise<Project | null> {
    return nullOnPrismaError(this.prisma.project.update({ where: { id }, data }), RECORD_NOT_FOUND);
  }

  /** Tasks are removed by the database (`onDelete: Cascade`). */
  async delete(id: string): Promise<boolean> {
    const { count } = await this.prisma.project.deleteMany({ where: { id } });
    return count > 0;
  }
}
