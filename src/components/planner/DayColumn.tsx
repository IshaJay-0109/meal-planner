import type { DayPlan } from '../../types';
import { useMealStore } from '../../store/useMealStore';
import { formatKey, todayKey } from '../../utils/dateUtils';

interface Props {
  date: string;
  plan?: DayPlan;
  onClick: () => void;
}

const WORKOUT_ICONS: Record<string, string> = {
  strength: '💪', hiit: '⚡', cardio: '🏃', yoga: '🧘', rest: '💤', other: '🏅',
};

export function DayColumn({ date, plan, onClick }: Props) {
  const getMealById = useMealStore((s) => s.getMealById);
  const today = todayKey();
  const isToday = date === today;
  const isPast = date < today;

  const [, , d] = date.split('-');
  const dayNum = parseInt(d, 10);
  const dayLabel = formatKey(date, { weekday: 'short' });

  const lunchMeal = plan?.lunchBox?.mealId ? getMealById(plan.lunchBox.mealId) : null;
  const dinnerMeal = plan?.dinner?.mealId ? getMealById(plan.dinner.mealId) : null;
  const snackMeal = plan?.snack?.mealId ? getMealById(plan.snack.mealId) : null;

  return (
    <button
      onClick={onClick}
      className={`flex flex-col gap-1 p-2 rounded-xl border text-left transition-all hover:border-accent/60 hover:shadow-sm min-h-[110px]
        ${isToday
          ? 'border-accent bg-orange-50 dark:bg-orange-950/20 shadow-sm'
          : isPast
          ? 'border-gray-100 dark:border-gray-800/50 bg-gray-50/50 dark:bg-gray-900/30 opacity-80'
          : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'}`}
    >
      <div className="flex items-center justify-between">
        <span className={`text-xs font-semibold ${isToday ? 'text-accent' : 'text-gray-500 dark:text-gray-400'}`}>
          {dayLabel}
        </span>
        <span className={`text-sm font-bold ${isToday ? 'text-accent' : 'text-gray-700 dark:text-gray-300'}`}>
          {dayNum}
        </span>
      </div>

      {plan?.workout?.type && (
        <span className="text-xs">{WORKOUT_ICONS[plan.workout.type]}</span>
      )}

      {lunchMeal && (
        <div className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 px-1.5 py-0.5 rounded truncate">
          {lunchMeal.name}
        </div>
      )}
      {plan?.lunchBox?.customName && !lunchMeal && (
        <div className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 px-1.5 py-0.5 rounded truncate italic">
          {plan.lunchBox.customName}
        </div>
      )}

      {dinnerMeal && (
        <div className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-1.5 py-0.5 rounded truncate">
          {dinnerMeal.name}
        </div>
      )}
      {plan?.dinner?.customName && !dinnerMeal && (
        <div className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-1.5 py-0.5 rounded truncate italic">
          {plan.dinner.customName}
        </div>
      )}

      {snackMeal && (
        <div className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-1.5 py-0.5 rounded truncate">
          {snackMeal.name}
        </div>
      )}

      {!lunchMeal && !dinnerMeal && !snackMeal && !plan?.lunchBox?.customName && !plan?.dinner?.customName && (
        <span className="text-xs text-gray-300 dark:text-gray-700 mt-auto">+ plan</span>
      )}
    </button>
  );
}
