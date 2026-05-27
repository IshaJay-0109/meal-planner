import { ThemeToggle } from '../common/ThemeToggle';
import { useSettingsStore } from '../../store/useSettingsStore';

interface Props {
  onShare: () => void;
}

export function Header({ onShare }: Props) {
  const name = useSettingsStore((s) => s.settings.housemateName);

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-gray-950/90 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-bold text-lg">
          <span>🍱</span>
          <span className="text-gray-900 dark:text-gray-100">Meal Planner</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:block text-sm text-gray-500 dark:text-gray-400">Hey, {name}</span>
          <button
            onClick={onShare}
            className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-accent text-gray-600 dark:text-gray-300 transition-colors"
          >
            <span>🔗</span> Share
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
