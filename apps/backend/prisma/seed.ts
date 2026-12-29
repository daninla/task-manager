import { PrismaPg } from '@prisma/adapter-pg';
import { loadEnv } from '../src/config/env.js';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { seedDatabase } from './seed-data.js';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: loadEnv().DATABASE_URL }),
});

try {
  const { projects, tasks } = await seedDatabase(prisma);
  process.stdout.write(`Seeded ${projects} projects and ${tasks} tasks\n`);
} finally {
  await prisma.$disconnect();
}
