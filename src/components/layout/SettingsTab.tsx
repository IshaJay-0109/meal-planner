import { useSettingsStore } from '../../store/useSettingsStore';
import { useMealStore } from '../../store/useMealStore';
import { useToast } from './Toast';
import { SEED_MEALS } from '../../constants/seedMeals';

export function SettingsTab() {
  const { settings, updateSettings } = useSettingsStore();
  const setMeals = useMealStore((s) => s.setMeals);
  const meals = useMealStore((s) => s.meals);
  const toast = useToast();

  return (
    <div className="space-y-4 max-w-md">
      <h2 className="text-base font-bold text-gray-900 dark:text-gray-100">Settings</h2>

      <div className="card p-4 space-y-4">
        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1 block">Your name (shown in shared plans)</label>
          <input
            className="input-base"
            value={settings.housemateName}
            onChange={(e) => updateSettings({ housemateName: e.target.value })}
            placeholder="e.g. Rishi"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1 block">Daily protein goal (g)</label>
          <input
            type="number"
            className="input-base"
            min={0}
            max={300}
            value={settings.proteinGoal}
            onChange={(e) => updateSettings({ proteinGoal: parseInt(e.target.value, 10) || 0 })}
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1 block">Theme</label>
          <div className="flex gap-2">
            {(['light', 'dark'] as const).map((t) => (
              <button
                key={t}
                onClick={() => updateSettings({ theme: t })}
                className={`flex-1 py-2 text-sm rounded-lg border transition-colors capitalize ${settings.theme === t ? 'bg-accent text-white border-accent' : 'btn-secondary'}`}
              >
                {t === 'light' ? '☀️ Light' : '🌙 Dark'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1 block">Week starts on</label>
          <div className="flex gap-2">
            {[true, false].map((mon) => (
              <button
                key={String(mon)}
                onClick={() => updateSettings({ weekStartsMonday: mon })}
                className={`flex-1 py-2 text-sm rounded-lg border transition-colors ${settings.weekStartsMonday === mon ? 'bg-accent text-white border-accent' : 'btn-secondary'}`}
              >
                {mon ? 'Monday' : 'Sunday'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-4 space-y-3">
        <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">Data</h3>
        <p className="text-xs text-gray-500">Meal library: {meals.length} meals</p>
        <button
          onClick={() => {
            if (confirm('Reset meal library to defaults? Your custom meals will be lost.')) {
              setMeals(SEED_MEALS);
              toast.show('Library reset to defaults');
            }
          }}
          className="btn-secondary text-sm text-red-500 hover:border-red-400"
        >
          Reset meal library
        </button>
      </div>
    </div>
  );
}
