import { useState } from 'react';
import { useMealStore } from '../../store/useMealStore';
import { usePlanStore } from '../../store/usePlanStore';
import { useShoppingStore } from '../../store/useShoppingStore';
import type { SharePayload } from '../../types';

interface Props {
  payload: SharePayload;
  onAccept: () => void;
  onDecline: () => void;
}

export function ImportPage({ payload, onAccept, onDecline }: Props) {
  const [mode, setMode] = useState<'merge' | 'replace'>('merge');
  const setMeals = useMealStore((s) => s.setMeals);
  const currentMeals = useMealStore((s) => s.meals);
  const setPlan = usePlanStore((s) => s.setPlan);
  const currentPlan = usePlanStore((s) => s.plan);
  const setAll = useShoppingStore((s) => s.setAll);

  function apply() {
    if (mode === 'replace') {
      setMeals(payload.meals);
      setPlan(payload.plan);
      setAll({}, payload.customShoppingItems);
    } else {
      const existing = new Set(currentMeals.map((m) => m.id));
      const merged = [...currentMeals, ...payload.meals.filter((m) => !existing.has(m.id))];
      setMeals(merged);
      setPlan({ ...currentPlan, ...payload.plan });
    }
    // Remove the ?plan= param from URL
    const url = new URL(window.location.href);
    url.searchParams.delete('plan');
    window.history.replaceState({}, '', url.toString());
    onAccept();
  }

  return (
    <div className="min-h-screen bg-orange-50 dark:bg-gray-950 flex items-center justify-center p-4">
      <div className="card max-w-md w-full p-6 space-y-5">
        <div className="text-center">
          <span className="text-5xl">🍱</span>
          <h1 className="text-xl font-bold mt-3 text-gray-900 dark:text-gray-100">Incoming meal plan</h1>
          <p className="text-sm text-gray-500 mt-1">
            Shared by <strong>{payload.exportedBy}</strong> on{' '}
            {new Date(payload.exportedAt).toLocaleDateString()}
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 space-y-1 text-sm">
          <p><span className="font-medium">Meals:</span> {payload.meals.length}</p>
          <p><span className="font-medium">Planned days:</span> {Object.keys(payload.plan).length}</p>
          <p><span className="font-medium">Your current meals:</span> {currentMeals.length}</p>
          <p><span className="font-medium">Your planned days:</span> {Object.keys(currentPlan).length}</p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase">How to import</p>
          <div className="flex gap-2">
            {(['merge', 'replace'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2 text-sm rounded-lg border transition-colors font-medium ${mode === m ? 'bg-accent text-white border-accent' : 'btn-secondary'}`}
              >
                {m === 'merge' ? '🔀 Merge' : '🔄 Replace'}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-400">
            {mode === 'merge'
              ? 'New meals added to your library; incoming days overlay your plan. Your data is preserved.'
              : 'Your entire plan and meal library will be replaced with this shared plan.'}
          </p>
        </div>

        <div className="flex gap-2">
          <button onClick={onDecline} className="btn-secondary flex-1 text-sm">Dismiss</button>
          <button onClick={apply} className="btn-primary flex-1 text-sm">Accept plan</button>
        </div>
      </div>
    </div>
  );
}
