import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import { loadEnv } from './config/env.js';
import { APP_OPTIONS, configureApp } from './configure-app.js';

// There is no authentication, so the API must not be reachable from the network.
const HOST = '127.0.0.1';

const { API_PORT } = loadEnv();
const app = await NestFactory.create<NestExpressApplication>(AppModule, APP_OPTIONS);
configureApp(app);
app.enableShutdownHooks();
await app.listen(API_PORT, HOST);
