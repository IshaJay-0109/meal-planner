import { useState } from 'react';
import { usePlanStore } from '../../store/usePlanStore';
import { useMealStore } from '../../store/useMealStore';
import { useSettingsStore } from '../../store/useSettingsStore';
import { todayKey, formatKey } from '../../utils/dateUtils';
import { ProteinRing } from './ProteinRing';
import { MealSlotCard } from './MealSlotCard';
import { DayEditModal } from '../planner/DayEditModal';

export function TodayTab() {
  const today = todayKey();
  const plan = usePlanStore((s) => s.plan);
  const getMealById = useMealStore((s) => s.getMealById);
  const proteinGoal = useSettingsStore((s) => s.settings.proteinGoal);
  const [editing, setEditing] = useState(false);

  const day = plan[today];
  const breakfastMeal = day?.breakfast?.mealId ? getMealById(day.breakfast.mealId) : undefined;
  const lunchMeal = day?.lunchBox?.mealId ? getMealById(day.lunchBox.mealId) : undefined;
  const dinnerMeal = day?.dinner?.mealId ? getMealById(day.dinner.mealId) : undefined;
  const snackMeal  = day?.snack?.mealId ? getMealById(day.snack.mealId) : undefined;

  const proteinToday =
    (breakfastMeal?.proteinGrams ?? 0) +
    (lunchMeal?.proteinGrams ?? 0) +
    (dinnerMeal?.proteinGrams ?? 0) +
    (snackMeal?.proteinGrams ?? 0);

  const greetingHour = new Date().getHours();
  const greeting = greetingHour < 12 ? 'Good morning' : greetingHour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="space-y-4">
      {/* Hero */}
      <div className="card p-5">
        <p className="text-sm text-gray-500 dark:text-gray-400">{greeting}</p>
        <p className="text-base font-semibold text-gray-800 dark:text-gray-200 mb-4">
          {formatKey(today, { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        <ProteinRing consumed={proteinToday} goal={proteinGoal} />
      </div>

      {/* Slots */}
      <MealSlotCard
        label="Breakfast"
        category="breakfast"
        slot={day?.breakfast ?? {}}
        meal={breakfastMeal}
        onEdit={() => setEditing(true)}
      />
      <MealSlotCard
        label="Lunch Box"
        category="lunchBox"
        slot={day?.lunchBox ?? {}}
        meal={lunchMeal}
        onEdit={() => setEditing(true)}
      />
      <MealSlotCard
        label="Dinner"
        category="dinner"
        slot={day?.dinner ?? {}}
        meal={dinnerMeal}
        onEdit={() => setEditing(true)}
      />
      <MealSlotCard
        label="Snack"
        category="snack"
        slot={day?.snack ?? {}}
        meal={snackMeal}
        onEdit={() => setEditing(true)}
      />

      {/* Quick snack suggestions */}
      <QuickSnacks onPickSnack={() => setEditing(true)} />

      <DayEditModal date={editing ? today : null} onClose={() => setEditing(false)} />
    </div>
  );
}

function QuickSnacks({ onPickSnack }: { onPickSnack: () => void }) {
  const meals = useMealStore((s) => s.meals);
  const snacks = meals.filter((m) => m.category === 'snack').slice(0, 4);

  if (!snacks.length) return null;

  return (
    <div className="card p-4">
      <h3 className="text-sm font-bold text-purple-600 dark:text-purple-400 mb-3">⚡ Quick snacks you can make now</h3>
      <div className="grid grid-cols-2 gap-2">
        {snacks.map((m) => (
          <div key={m.id} className="bg-purple-50 dark:bg-purple-950/20 rounded-lg p-2 text-xs">
            <p className="font-medium text-gray-800 dark:text-gray-200 leading-snug">{m.name}</p>
            <p className="text-gray-400">⏱ {m.prepMins}min · 💪 {m.proteinGrams}g</p>
          </div>
        ))}
      </div>
      <button onClick={onPickSnack} className="mt-3 text-xs text-purple-600 dark:text-purple-400 hover:underline">
        Plan today's snack →
      </button>
    </div>
  );
}
