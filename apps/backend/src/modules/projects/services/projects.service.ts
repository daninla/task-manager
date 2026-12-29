import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateProjectInput, Project, UpdateProjectInput } from '@task-manager/shared';
import type { Project as ProjectRecord } from '../../../generated/prisma/client.js';
import { ProjectsRepository } from '../repositories/projects.repository.js';

@Injectable()
export class ProjectsService {
  constructor(private readonly projectsRepository: ProjectsRepository) {}

  async list(): Promise<Project[]> {
    return (await this.projectsRepository.findAll()).map(toProject);
  }

  async get(id: string): Promise<Project> {
    return toProject(requireProject(await this.projectsRepository.findById(id)));
  }

  async create(input: CreateProjectInput): Promise<Project> {
    return toProject(await this.projectsRepository.create(input));
  }

  async update(id: string, input: UpdateProjectInput): Promise<Project> {
    return toProject(requireProject(await this.projectsRepository.update(id, input)));
  }

  async delete(id: string): Promise<void> {
    if (!(await this.projectsRepository.delete(id))) {
      throw projectNotFound();
    }
  }
}

const projectNotFound = () => new NotFoundException('Project not found');

function requireProject(project: ProjectRecord | null): ProjectRecord {
  if (!project) {
    throw projectNotFound();
  }
  return project;
}

function toProject(record: ProjectRecord): Project {
  return {
    id: record.id,
    name: record.name,
    description: record.description,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };
}
