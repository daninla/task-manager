import { z } from 'zod';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const THEMES = ['light', 'dark'] as const;
export const LANGUAGES = ['en', 'uk'] as const;

export type Theme = (typeof THEMES)[number];
export type Language = (typeof LANGUAGES)[number];

interface Preferences {
  theme: Theme;
  language: Language;
}

const browserLanguage = (): Language =>
  LANGUAGES.find((language) => navigator.language.startsWith(language)) ?? 'en';

/** Replaces values written by another version of the app or edited by hand. */
const savedPreferencesSchema = z.object({
  theme: z.enum(THEMES).catch('dark'),
  language: z.enum(LANGUAGES).catch(browserLanguage),
});

/** Personal display settings, kept in localStorage. `index.html` reads the same key. */
export const usePreferences = create<Preferences>()(
  persist((): Preferences => ({ theme: 'dark', language: browserLanguage() }), {
    name: 'preferences',
    merge: (saved, current) => ({ ...current, ...savedPreferencesSchema.parse(saved ?? {}) }),
  }),
);

/** Mirrors the preferences to `<html>`, where CSS and assistive technology read them. */
export function syncPreferencesWithDocument(): void {
  const apply = ({ theme, language }: Preferences) => {
    document.documentElement.dataset['theme'] = theme;
    document.documentElement.lang = language;
  };
  apply(usePreferences.getState());
  usePreferences.subscribe(apply);
}
