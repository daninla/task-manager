import { Module } from '@nestjs/common';
import { ProjectsController } from './controllers/projects.controller.js';
import { ProjectsRepository } from './repositories/projects.repository.js';
import { ProjectsService } from './services/projects.service.js';

@Module({
  controllers: [ProjectsController],
  providers: [ProjectsService, ProjectsRepository],
  exports: [ProjectsService],
})
export class ProjectsModule {}
