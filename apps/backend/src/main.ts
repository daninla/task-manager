import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import { loadEnv } from './config/env.js';
import { APP_OPTIONS, configureApp } from './configure-app.js';

const { API_HOST, API_PORT } = loadEnv();
const app = await NestFactory.create<NestExpressApplication>(AppModule, APP_OPTIONS);
configureApp(app);
app.enableShutdownHooks();
await app.listen(API_PORT, API_HOST);
