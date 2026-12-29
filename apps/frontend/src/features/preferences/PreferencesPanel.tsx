import { useId } from 'react';
import { LANGUAGE_NAMES, useMessages } from '@/shared/i18n';
import { LANGUAGES, THEMES, usePreferences } from '@/shared/preferences/store';
import { SegmentedControl } from '@/shared/ui/SegmentedControl';

const LANGUAGE_OPTIONS = LANGUAGES.map((value) => ({ value, label: LANGUAGE_NAMES[value] }));

export function PreferencesPanel() {
  const t = useMessages();
  const { theme, language } = usePreferences();
  // The panel is rendered twice (sidebar and mobile drawer); radio groups need unique names.
  const id = useId();

  return (
    <div className="flex flex-col gap-2 border-t border-line px-3 py-3">
      <SegmentedControl
        label={t.preferences.language}
        hideLabel
        name={`${id}-language`}
        options={LANGUAGE_OPTIONS}
        value={language}
        onValueChange={(value) => usePreferences.setState({ language: value })}
      />
      <SegmentedControl
        label={t.preferences.theme}
        hideLabel
        name={`${id}-theme`}
        options={THEMES.map((value) => ({ value, label: t.preferences.themes[value] }))}
        value={theme}
        onValueChange={(value) => usePreferences.setState({ theme: value })}
      />
    </div>
  );
}
