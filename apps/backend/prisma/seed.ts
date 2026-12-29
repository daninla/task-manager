import { PrismaPg } from '@prisma/adapter-pg';
import { loadEnv } from '../src/config/env.js';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { seedDatabase } from './seed-data.js';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: loadEnv().DATABASE_URL }),
});

// Used by the Docker image, which must not reset the examples on every start.
const onlyIfEmpty = process.argv.includes('--if-empty');

try {
  if (onlyIfEmpty && (await prisma.project.count()) > 0) {
    process.stdout.write('The database already has projects, nothing to seed\n');
  } else {
    const { projects, tasks } = await seedDatabase(prisma);
    process.stdout.write(`Seeded ${projects} projects and ${tasks} tasks\n`);
  }
} finally {
  await prisma.$disconnect();
}
