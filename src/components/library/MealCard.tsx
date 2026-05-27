import { useState } from 'react';
import type { Meal } from '../../types';
import { CategoryPill, TagPill } from '../common/TagPill';
import { StarRating } from '../common/StarRating';
import { RecipeLinks } from './RecipeLinks';
import { useMealStore } from '../../store/useMealStore';

interface Props {
  meal: Meal;
  onEdit: (meal: Meal) => void;
  compact?: boolean;
}

const PROTEIN_COLORS: Record<string, string> = {
  chicken: 'text-orange-600 dark:text-orange-400',
  paneer:  'text-yellow-600 dark:text-yellow-400',
  egg:     'text-amber-600 dark:text-amber-400',
  fish:    'text-blue-600 dark:text-blue-400',
  tofu:    'text-lime-600 dark:text-lime-400',
  lentils: 'text-violet-600 dark:text-violet-400',
  mixed:   'text-teal-600 dark:text-teal-400',
};

export function MealCard({ meal, onEdit, compact }: Props) {
  const [expanded, setExpanded] = useState(false);
  const updateMeal = useMealStore((s) => s.updateMeal);
  const deleteMeal = useMealStore((s) => s.deleteMeal);

  return (
    <div className="card p-4 flex flex-col gap-2 hover:border-accent/50 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-sm leading-snug text-gray-900 dark:text-gray-100">{meal.name}</h3>
        <CategoryPill category={meal.category} />
      </div>

      <div className="flex flex-wrap gap-1.5">
        <TagPill className={PROTEIN_COLORS[meal.protein]}>{meal.protein}</TagPill>
        <TagPill>💪 {meal.proteinGrams}g</TagPill>
        <TagPill>⏱ {meal.prepMins}m</TagPill>
        <TagPill>{meal.difficulty}</TagPill>
      </div>

      <StarRating
        value={meal.rating}
        onChange={(v) => updateMeal(meal.id, { rating: v })}
      />

      {!compact && (
        <>
          {meal.ingredients.length > 0 && (
            <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
              {meal.ingredients.map((i) => i.raw).join(', ')}
            </p>
          )}

          {expanded && <RecipeLinks links={meal.recipeLinks} />}

          <div className="flex flex-wrap gap-1.5 mt-1">
            {meal.recipeLinks.length > 0 && (
              <button
                onClick={() => setExpanded((e) => !e)}
                className="text-xs text-red-600 dark:text-red-400 hover:underline"
              >
                {expanded ? '▲ Hide recipe' : '▶ Show recipe'}
              </button>
            )}
            <button onClick={() => onEdit(meal)} className="text-xs text-accent hover:underline">Edit</button>
            <button
              onClick={() => { if (confirm(`Delete "${meal.name}"?`)) deleteMeal(meal.id); }}
              className="text-xs text-red-500 hover:underline ml-auto"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
