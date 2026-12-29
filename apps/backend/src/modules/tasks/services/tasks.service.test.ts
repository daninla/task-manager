import { NotFoundException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import type { Task } from '../../../generated/prisma/client.js';
import type { ProjectsService } from '../../projects/services/projects.service.js';
import type { TasksRepository } from '../repositories/tasks.repository.js';
import { TasksService } from './tasks.service.js';

const record: Task = {
  id: 'task',
  projectId: 'project',
  title: 'Task',
  description: null,
  status: 'TODO',
  priority: 'MEDIUM',
  dueDate: new Date('2027-01-15T00:00:00.000Z'),
  createdAt: new Date('2027-01-01T10:00:00.000Z'),
  updatedAt: new Date('2027-01-01T10:00:00.000Z'),
};

function setup() {
  const repository = {
    findByProject: vi.fn<TasksRepository['findByProject']>().mockResolvedValue([record]),
    create: vi.fn<TasksRepository['create']>().mockResolvedValue(null),
    delete: vi.fn<TasksRepository['delete']>().mockResolvedValue(false),
  };
  const projects = { get: vi.fn<ProjectsService['get']>() };
  const service = new TasksService(
    repository as unknown as TasksRepository,
    projects as unknown as ProjectsService,
  );
  return { service, repository, projects };
}

describe('TasksService', () => {
  it('serializes due dates as calendar days and passes filters through', async () => {
    const { service, repository } = setup();
    const [task] = await service.listByProject('project', { status: 'TODO' });
    expect(task?.dueDate).toBe('2027-01-15');
    expect(repository.findByProject).toHaveBeenCalledWith('project', { status: 'TODO' });
  });

  it('does not query tasks of an unknown project', async () => {
    const { service, repository, projects } = setup();
    projects.get.mockRejectedValue(new NotFoundException('Project not found'));
    await expect(service.listByProject('nope', {})).rejects.toThrow('Project not found');
    expect(repository.findByProject).not.toHaveBeenCalled();
  });

  it('reports the missing resource', async () => {
    const { service } = setup();
    await expect(
      service.create('nope', { title: 'Task', status: 'TODO', priority: 'LOW' }),
    ).rejects.toThrow('Project not found');
    await expect(service.delete('nope')).rejects.toThrow('Task not found');
  });
});
