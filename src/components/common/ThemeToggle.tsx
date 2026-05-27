import { useSettingsStore } from '../../store/useSettingsStore';

export function ThemeToggle() {
  const theme = useSettingsStore((s) => s.settings.theme);
  const updateSettings = useSettingsStore((s) => s.updateSettings);

  return (
    <button
      onClick={() => updateSettings({ theme: theme === 'dark' ? 'light' : 'dark' })}
      className="p-2 rounded-lg text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      title="Toggle theme"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}
