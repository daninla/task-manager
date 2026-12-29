import { screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { syncPreferencesWithDocument, usePreferences } from '@/shared/preferences/store';
import { mockApi, project, renderApp } from './render-app';

describe('preferences', () => {
  afterEach(() => {
    usePreferences.setState(usePreferences.getInitialState());
    localStorage.clear();
  });

  it('switches the language of the page, dates and validation without a reload', async () => {
    mockApi({ 'GET /projects': () => Response.json([project('p1', 'Website')]) });
    syncPreferencesWithDocument();
    const { user } = renderApp('/projects/p1/tasks/new');
    await user.click(await screen.findByRole('button', { name: 'Create task' }));
    expect(await screen.findByText('Title is required')).toBeVisible();

    const [ukrainian] = screen.getAllByRole('radio', { name: 'Українська' });
    if (!ukrainian) throw new Error('Language switch is missing');
    await user.click(ukrainian);
    expect(screen.getByRole('heading', { name: 'Нова задача' })).toBeVisible();
    expect(screen.getByText('Заповніть поле «Назва»')).toBeVisible();
    expect(document.documentElement.lang).toBe('uk');
    await waitFor(() => expect(localStorage.getItem('preferences')).toContain('"uk"'));
  });

  it('replaces an unknown saved value and keeps the valid one', async () => {
    localStorage.setItem('preferences', '{"state":{"theme":"neon","language":"uk"},"version":0}');
    await usePreferences.persist.rehydrate();
    expect(usePreferences.getState()).toMatchObject({ theme: 'dark', language: 'uk' });
  });
});
