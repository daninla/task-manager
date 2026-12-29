import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { defineConfig, devices } from '@playwright/test';

if (existsSync('.env')) loadEnvFile('.env');

// The tests delete every project, so they only ever run against a dedicated database.
const databaseUrl = process.env['E2E_DATABASE_URL'];
if (!databaseUrl || !new URL(databaseUrl).pathname.endsWith('_e2e')) {
  throw new Error('E2E_DATABASE_URL must point to a database whose name ends with "_e2e"');
}

const API_PORT = '3100';
const baseURL = 'http://localhost:4173';

export default defineConfig({
  testDir: 'e2e',
  // All tests share one database.
  workers: 1,
  forbidOnly: Boolean(process.env['CI']),
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: [
    {
      command: 'pnpm --filter @task-manager/backend db:deploy && node apps/backend/dist/main.js',
      url: `http://127.0.0.1:${API_PORT}/api/projects`,
      env: { DATABASE_URL: databaseUrl, API_PORT },
      reuseExistingServer: false,
    },
    {
      command: 'pnpm --filter @task-manager/frontend preview',
      url: baseURL,
      env: { API_PORT },
      reuseExistingServer: false,
    },
  ],
});
