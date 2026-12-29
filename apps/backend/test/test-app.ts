import type { Server } from 'node:http';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { APP_OPTIONS, configureApp } from '../src/configure-app.js';
import { PrismaService } from '../src/database/prisma.service.js';

export async function createTestApp() {
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
  const app = moduleRef.createNestApplication<NestExpressApplication<Server>>({
    ...APP_OPTIONS,
    logger: false,
  });
  configureApp(app);
  await app.init();
  const prisma = app.get(PrismaService);
  return {
    prisma,
    api: () => request(app.getHttpServer()),
    reset: () => prisma.project.deleteMany(),
    close: () => app.close(),
  };
}

export type TestApp = Awaited<ReturnType<typeof createTestApp>>;
export const UNKNOWN_ID = '11111111-1111-4111-8111-111111111111';
