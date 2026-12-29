import { execFileSync } from 'node:child_process';
import { config } from 'dotenv';

/** Points the tests at a disposable database and applies the committed migrations to it. */
export default function setup(): void {
  config({ path: new URL('../../../.env', import.meta.url), quiet: true });
  const url = process.env['TEST_DATABASE_URL'];
  if (!url || !new URL(url).pathname.endsWith('_test')) {
    throw new Error('TEST_DATABASE_URL must point to a database whose name ends with "_test"');
  }
  process.env['DATABASE_URL'] = url;
  execFileSync('pnpm', ['exec', 'prisma', 'migrate', 'deploy'], { stdio: 'pipe' });
}
