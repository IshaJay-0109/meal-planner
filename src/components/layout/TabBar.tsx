import type { Tab } from '../../types';

const TABS: Array<{ id: Tab; label: string; icon: string }> = [
  { id: 'today',    label: 'Today',    icon: '🌅' },
  { id: 'planner',  label: 'Planner',  icon: '📅' },
  { id: 'library',  label: 'Library',  icon: '🍽️' },
  { id: 'shopping', label: 'Shopping', icon: '🛒' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
];

interface Props {
  active: Tab;
  onChange: (t: Tab) => void;
}

export function TabBar({ active, onChange }: Props) {
  return (
    <nav className="sticky top-14 z-30 bg-white/90 dark:bg-gray-950/90 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-2 flex gap-1 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-3 text-sm font-medium whitespace-nowrap transition-colors
              ${active === tab.id ? 'tab-active' : 'tab-inactive'}`}
          >
            <span>{tab.icon}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
