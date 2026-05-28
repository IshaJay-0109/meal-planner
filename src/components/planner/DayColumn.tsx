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

const SLOTS = [
  { key: 'breakfast' as const, color: 'bg-yellow-400 dark:bg-yellow-500',  emptyColor: 'bg-yellow-100 dark:bg-yellow-900/30',  label: '🌅' },
  { key: 'lunchBox'  as const, color: 'bg-orange-400 dark:bg-orange-500',  emptyColor: 'bg-orange-100 dark:bg-orange-900/30',  label: '🍱' },
  { key: 'dinner'    as const, color: 'bg-green-400 dark:bg-green-500',    emptyColor: 'bg-green-100 dark:bg-green-900/30',    label: '🍽️' },
  { key: 'snack'     as const, color: 'bg-purple-400 dark:bg-purple-500',  emptyColor: 'bg-purple-100 dark:bg-purple-900/30',  label: '⚡' },
] as const;

export function DayColumn({ date, plan, onClick }: Props) {
  const getMealById = useMealStore((s) => s.getMealById);
  const today = todayKey();
  const isToday = date === today;
  const isPast  = date < today;

  const [, , d] = date.split('-');
  const dayNum   = parseInt(d, 10);
  const dayLabel = formatKey(date, { weekday: 'short' });

  // Resolve each slot
  const slotMeals = SLOTS.map(({ key }) => {
    const slot = plan?.[key];
    const meal = slot?.mealId ? getMealById(slot.mealId) : null;
    return { meal, custom: slot?.customName ?? null };
  });

  const filledCount  = slotMeals.filter((s) => s.meal || s.custom).length;
  const totalProtein = slotMeals.reduce((acc, s) => acc + (s.meal?.proteinGrams ?? 0), 0);

  // Find the first planned meal name for a compact preview
  const firstMeal = slotMeals.find((s) => s.meal || s.custom);
  const previewName = firstMeal?.meal?.name ?? firstMeal?.custom ?? null;
  const previewShort = previewName
    ? previewName.split(/[\s+–(]/)[0]   // first word only
    : null;

  return (
    <button
      onClick={onClick}
      className={`group flex flex-col gap-1.5 p-2 rounded-xl border text-left transition-all
        hover:border-accent/60 hover:shadow-md hover:-translate-y-0.5 min-h-[120px] w-full
        ${isToday
          ? 'border-accent bg-orange-50 dark:bg-orange-950/20 shadow-sm'
          : isPast
          ? 'border-gray-100 dark:border-gray-800/50 bg-gray-50/50 dark:bg-gray-900/30 opacity-75'
          : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'}`}
    >
      {/* Header: day name + date number */}
      <div className="flex items-center justify-between">
        <span className={`text-[10px] font-semibold uppercase tracking-wide
          ${isToday ? 'text-accent' : 'text-gray-400 dark:text-gray-500'}`}>
          {dayLabel}
        </span>
        <span className={`text-sm font-bold leading-none
          ${isToday
            ? 'text-white bg-accent rounded-full w-5 h-5 flex items-center justify-center text-[11px]'
            : 'text-gray-700 dark:text-gray-200'}`}>
          {dayNum}
        </span>
      </div>

      {/* 4 slot indicator bars in 2×2 grid */}
      <div className="grid grid-cols-2 gap-1">
        {SLOTS.map(({ key, color, emptyColor }, i) => {
          const { meal, custom } = slotMeals[i];
          const filled = !!(meal || custom);
          return (
            <div
              key={key}
              className={`h-1.5 rounded-full transition-colors ${filled ? color : emptyColor}`}
            />
          );
        })}
      </div>

      {/* First meal name preview */}
      {previewShort && (
        <p className="text-[10px] leading-tight text-gray-500 dark:text-gray-400 truncate">
          {previewShort}
          {filledCount > 1 && (
            <span className="text-gray-400 dark:text-gray-600"> +{filledCount - 1}</span>
          )}
        </p>
      )}

      {/* Bottom row: protein total + workout icon */}
      <div className="flex items-center justify-between mt-auto">
        {totalProtein > 0 ? (
          <span className="text-[10px] font-medium text-accent">
            {totalProtein}g
          </span>
        ) : (
          <span className="text-[10px] text-gray-300 dark:text-gray-700">
            {filledCount === 0 ? '+ plan' : ''}
          </span>
        )}
        {plan?.workout?.type && (
          <span className="text-xs leading-none">{WORKOUT_ICONS[plan.workout.type]}</span>
        )}
      </div>
    </button>
  );
}
