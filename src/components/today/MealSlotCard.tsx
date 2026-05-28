import type { MealSlot, Meal, MealCategory } from '../../types';
import { RecipeLinks } from '../library/RecipeLinks';
import { useState } from 'react';

interface Props {
  label: string;
  category: MealCategory;
  slot: MealSlot;
  meal?: Meal;
  onEdit: () => void;
}

const SLOT_STYLES: Record<MealCategory, { border: string; bg: string; text: string }> = {
  breakfast: { border: 'border-yellow-200 dark:border-yellow-900/50', bg: 'bg-yellow-50 dark:bg-yellow-950/20', text: 'text-yellow-600 dark:text-yellow-400' },
  lunchBox:  { border: 'border-orange-200 dark:border-orange-900/50', bg: 'bg-orange-50 dark:bg-orange-950/20', text: 'text-orange-600 dark:text-orange-400' },
  dinner:    { border: 'border-green-200 dark:border-green-900/50',   bg: 'bg-green-50 dark:bg-green-950/20',  text: 'text-green-600 dark:text-green-400' },
  snack:     { border: 'border-purple-200 dark:border-purple-900/50', bg: 'bg-purple-50 dark:bg-purple-950/20', text: 'text-purple-600 dark:text-purple-400' },
};

export function MealSlotCard({ label, category, slot, meal, onEdit }: Props) {
  const [showLinks, setShowLinks] = useState(false);
  const s = SLOT_STYLES[category];

  return (
    <div className={`rounded-xl border p-4 ${s.border} ${s.bg}`}>
      <div className="flex items-center justify-between mb-2">
        <span className={`text-xs font-bold uppercase tracking-wide ${s.text}`}>{label}</span>
        <button onClick={onEdit} className="text-xs text-gray-400 hover:text-accent transition-colors">
          {meal || slot.customName ? 'Change' : '+ Plan'}
        </button>
      </div>

      {meal ? (
        <div>
          <p className="font-semibold text-sm text-gray-900 dark:text-gray-100">{meal.name}</p>
          <div className="flex gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400">
            <span>💪 {meal.proteinGrams}g</span>
            <span>⏱ {meal.prepMins}min</span>
            <span>{meal.difficulty}</span>
          </div>
          {meal.ingredients.length > 0 && (
            <p className="text-xs text-gray-400 mt-1 line-clamp-1">
              {meal.ingredients.map((i) => i.raw).join(', ')}
            </p>
          )}
          {meal.recipeLinks.length > 0 && (
            <button
              onClick={() => setShowLinks((v) => !v)}
              className="text-xs text-red-500 hover:underline mt-1.5"
            >
              {showLinks ? '▲ Hide recipe' : '▶ Show recipe'}
            </button>
          )}
          {showLinks && <RecipeLinks links={meal.recipeLinks} />}
        </div>
      ) : slot.customName ? (
        <p className="text-sm italic text-gray-600 dark:text-gray-400">{slot.customName}</p>
      ) : (
        <p className="text-sm text-gray-400 dark:text-gray-600">Nothing planned yet</p>
      )}
    </div>
  );
}
