import { type APIRequestContext, expect, type Page, test } from '@playwright/test';

async function createProject(request: APIRequestContext, name: string): Promise<string> {
  const response = await request.post('/api/projects', { data: { name } });
  expect(response.status()).toBe(201);
  return (await response.json()).id;
}

async function createTask(request: APIRequestContext, projectId: string, data: object) {
  const response = await request.post(`/api/projects/${projectId}/tasks`, { data });
  expect(response.status()).toBe(201);
  return (await response.json()).id as string;
}

const taskRow = (page: Page, title: string) =>
  page
    .getByRole('list', { name: 'Tasks' })
    .getByRole('listitem')
    .filter({ has: page.getByRole('link', { name: title, exact: true }) });

test.beforeEach(async ({ request }) => {
  const projects: { id: string }[] = await (await request.get('/api/projects')).json();
  for (const { id } of projects) {
    await request.delete(`/api/projects/${id}`);
  }
});

test('manages a project and its tasks from creation to deletion', async ({ page, request }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Create project' }).click();
  await page.getByRole('button', { name: 'Create project' }).click();
  await expect(page.getByText('Name is required')).toBeVisible();
  await page.getByLabel('Name').fill('Launch');
  await page.getByRole('button', { name: 'Create project' }).click();
  await expect(page.getByRole('heading', { name: 'Launch', level: 1 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'No tasks yet' })).toBeVisible();

  await page.getByRole('link', { name: 'New task' }).click();
  await page.getByLabel('Title').fill('Write release notes');
  await page.getByLabel('Due date').fill('2020-02-29');
  await page.getByRole('button', { name: 'Create task' }).click();
  const row = taskRow(page, 'Write release notes');
  await expect(row).toContainText('Medium');
  await expect(row).toContainText('Overdue');
  await expect(row).toContainText('Feb 29, 2020');

  await page.getByLabel('Status of Write release notes').selectOption('Done');
  await expect(row).not.toContainText('Overdue');
  await page.reload();
  await expect(page.getByLabel('Status of Write release notes')).toHaveValue('DONE');

  await page.getByRole('link', { name: 'Edit Write release notes' }).click();
  await expect(page.getByLabel('Due date')).toHaveValue('2020-02-29');
  await page.getByLabel('Title').fill('Publish release notes');
  await page.getByRole('radio', { name: 'High' }).check();
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(taskRow(page, 'Publish release notes')).toContainText('High');

  await page.getByRole('button', { name: 'Delete Publish release notes' }).click();
  await page.getByRole('button', { name: 'Delete task' }).click();
  await expect(page.getByRole('heading', { name: 'No tasks yet' })).toBeVisible();

  await page.getByRole('link', { name: 'Edit', exact: true }).click();
  await page.getByLabel('Name').fill('Launch 2.0');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(
    page.getByRole('navigation', { name: 'Projects' }).getByRole('link', { name: 'Launch 2.0' }),
  ).toBeVisible();

  const projectId = new URL(page.url()).pathname.split('/')[2] ?? '';
  const taskId = await createTask(request, projectId, { title: 'Orphan candidate' });
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  const dialog = page.getByRole('alertdialog', { name: 'Delete project?' });
  await expect(dialog).toContainText('all of its tasks');
  await dialog.getByRole('button', { name: 'Delete project' }).click();
  await expect(page.getByRole('heading', { name: 'Create your first project' })).toBeVisible();
  expect((await request.get(`/api/tasks/${taskId}`)).status()).toBe(404);
});

test('filters tasks and keeps the filters while editing', async ({ page, request }) => {
  const projectId = await createProject(request, 'Filters');
  await createTask(request, projectId, { title: 'Alpha', priority: 'HIGH' });
  await createTask(request, projectId, { title: 'Beta', priority: 'LOW' });
  await createTask(request, projectId, { title: 'Gamma', priority: 'HIGH', status: 'DONE' });

  await page.goto(`/projects/${projectId}`);
  const rows = page.getByRole('list', { name: 'Tasks' }).getByRole('listitem');
  await expect(rows).toHaveCount(3);
  await page.getByLabel('Filter by priority').selectOption('High');
  await expect(rows).toHaveCount(2);
  await page.getByRole('radio', { name: 'To do' }).click();
  await expect(page.getByRole('radio', { name: 'To do' })).toBeChecked();
  await expect(rows).toHaveCount(1);
  await expect(taskRow(page, 'Alpha')).toBeVisible();

  await page.getByRole('link', { name: 'Edit Alpha' }).click();
  await page.getByRole('link', { name: 'Cancel' }).click();
  await expect(rows).toHaveCount(1);

  // The task no longer matches the active filter once its status changes.
  await page.getByLabel('Status of Alpha').selectOption('Done');
  await expect(page.getByRole('heading', { name: 'No matching tasks' })).toBeVisible();
  await page.getByRole('button', { name: 'Show all tasks' }).click();
  await expect(rows).toHaveCount(3);

  await page.getByRole('button', { name: 'Delete Beta' }).click();
  await page.getByRole('button', { name: 'Delete task' }).click();
  await expect(rows).toHaveCount(2);
  await expect(page.getByRole('main')).toBeFocused();
});

test('deleting the open project moves to a remaining one', async ({ page, request }) => {
  await createProject(request, 'Stays');
  const projectId = await createProject(request, 'Goes');
  await page.goto(`/projects/${projectId}`);
  const openDialog = page.getByRole('button', { name: 'Delete', exact: true });

  // Opened from the keyboard: Safari does not focus buttons on mouse click.
  await openDialog.press('Enter');
  await expect(page.getByRole('alertdialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('alertdialog')).toBeHidden();
  await expect(openDialog).toBeFocused();

  await openDialog.click();
  await page.getByRole('button', { name: 'Delete project' }).click();
  await expect(page.getByRole('heading', { name: 'Stays', level: 1 })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Goes' })).toHaveCount(0);
});

test('works on a phone without horizontal scrolling', async ({ page, request }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  const first = await createProject(request, 'First');
  await createProject(request, 'Second');
  await createTask(request, first, { title: 'x'.repeat(200), dueDate: '2020-01-01' });

  await page.goto(`/projects/${first}`);
  await expect(page.getByText('Overdue')).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);

  await page.getByRole('button', { name: 'Open project navigation' }).click();
  await page.getByRole('link', { name: 'Second' }).click();
  await expect(page.getByRole('heading', { name: 'Second', level: 1 })).toBeVisible();
  await expect(page.getByRole('dialog', { name: 'Project navigation' })).toBeHidden();
});

test('shows a new task even when it does not match the active filter', async ({
  page,
  request,
}) => {
  const projectId = await createProject(request, 'Filters');
  await page.goto(`/projects/${projectId}?status=DONE`);
  await page.getByRole('link', { name: 'New task' }).click();
  await page.getByLabel('Title').fill('Fresh');
  await page.getByRole('button', { name: 'Create task' }).click();
  await expect(taskRow(page, 'Fresh')).toBeVisible();
  await expect(page.getByRole('radio', { name: 'All' })).toBeChecked();
});

test('keeps the dialog open while a deletion is in progress', async ({ page, request }) => {
  const projectId = await createProject(request, 'Slow');
  await page.goto(`/projects/${projectId}`);
  const release = Promise.withResolvers<undefined>();
  await page.route('**/api/projects/*', async (route) => {
    await release.promise;
    await route.fulfill({ status: 500, json: { message: 'Something went wrong' } });
  });

  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  await page.getByRole('button', { name: 'Delete project' }).click();
  await expect(page.getByRole('button', { name: 'Deleting…' })).toBeVisible();
  // Browsers let a repeated Escape close a dialog even when the page cancels it.
  for (let press = 0; press < 3; press++) await page.keyboard.press('Escape');
  release.resolve(undefined);

  const dialog = page.getByRole('alertdialog', { name: 'Delete project?' });
  await expect(dialog.getByRole('alert')).toHaveText('Something went wrong. Please try again.');
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await expect(dialog).toBeHidden();
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(dialog).toBeVisible();
});

test('moves focus to the next task when a status change filters the row out', async ({
  page,
  request,
}) => {
  const projectId = await createProject(request, 'Focus');
  await createTask(request, projectId, { title: 'Below' });
  await createTask(request, projectId, { title: 'Above' });
  await page.goto(`/projects/${projectId}?status=TODO`);

  const above = page.getByLabel('Status of Above');
  await above.focus();
  await above.selectOption('Done');
  await expect(page.getByLabel('Status of Below')).toBeFocused();

  await page.getByLabel('Status of Below').selectOption('Done');
  await expect(page.getByRole('heading', { name: 'No matching tasks' })).toBeVisible();
  await expect(page.getByRole('main')).toBeFocused();
});

test('remembers the chosen language and theme', async ({ page, request }) => {
  // Dark is the default even when the operating system prefers light.
  await page.emulateMedia({ colorScheme: 'light' });
  const projectId = await createProject(request, 'Preferences');
  await page.goto(`/projects/${projectId}`);
  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  const dark = await background();

  await page.getByRole('radio', { name: 'Light' }).click();
  await expect.poll(background).not.toBe(dark);
  const light = await background();
  await page.getByRole('radio', { name: 'Українська' }).click();
  await expect(page.getByRole('heading', { name: 'Задач ще немає' })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Задач ще немає' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'uk');
  expect(await background()).toBe(light);
});

test('opens a task to read it and edits it only through the pencil', async ({ page, request }) => {
  const projectId = await createProject(request, 'Details');
  await createTask(request, projectId, { title: 'Alpha', description: 'Read me first' });
  await page.goto(`/projects/${projectId}?status=TODO`);

  await page.getByRole('link', { name: 'Alpha', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Alpha', level: 1 })).toBeVisible();
  await expect(page.getByText('Read me first')).toBeVisible();
  await expect(page.getByRole('textbox')).toHaveCount(0);
  await page.getByLabel('Status of Alpha').selectOption('In progress');
  await expect(page.getByLabel('Status of Alpha')).toHaveAttribute('aria-busy', 'false');
  await page.reload();
  await expect(page.getByLabel('Status of Alpha')).toHaveValue('IN_PROGRESS');

  await page.getByRole('link', { name: 'Edit', exact: true }).click();
  await page.getByRole('textbox', { name: 'Description' }).fill('Updated text');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByRole('heading', { name: 'Alpha', level: 1 })).toBeVisible();
  await expect(page.getByText('Updated text')).toBeVisible();

  await page.getByRole('main').getByRole('link', { name: 'Details' }).click();
  await expect(page).toHaveURL(`/projects/${projectId}?status=TODO`);
});
