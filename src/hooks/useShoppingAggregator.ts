import { useMemo } from 'react';
import { useMealStore } from '../store/useMealStore';
import { usePlanStore } from '../store/usePlanStore';
import { useShoppingStore } from '../store/useShoppingStore';
import { CATEGORY_KEYWORDS } from '../constants/ingredientCategories';
import { daysInRange } from '../utils/dateUtils';
import type { AggregatedIngredient, IngredientCategory } from '../types';

function categorise(name: string): IngredientCategory {
  const lower = name.toLowerCase();
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if ((keywords as readonly string[]).some((kw) => lower.includes(kw))) {
      return cat as IngredientCategory;
    }
  }
  return 'pantry';
}

export function useShoppingAggregator(start: string, end: string) {
  const meals = useMealStore((s) => s.meals);
  const plan = usePlanStore((s) => s.plan);
  const { bought, customItems } = useShoppingStore();

  return useMemo(() => {
    const days = daysInRange(start, end);
    const map = new Map<string, AggregatedIngredient>();

    for (const date of days) {
      const day = plan[date];
      if (!day) continue;
      for (const slot of ['breakfast', 'lunchBox', 'dinner', 'snack'] as const) {
        const slotData = day[slot];
        if (!slotData?.mealId) continue;
        const meal = meals.find((m) => m.id === slotData.mealId);
        if (!meal) continue;
        for (const ing of meal.ingredients) {
          const key = ing.name;
          const existing = map.get(key);
          if (existing) {
            if (!existing.sources.includes(meal.name)) existing.sources.push(meal.name);
          } else {
            map.set(key, {
              normalised: key,
              displayName: ing.raw,
              qty: ing.qty,
              unit: ing.unit,
              sources: [meal.name],
              category: categorise(ing.name),
              isBought: !!bought[key],
            });
          }
        }
      }
    }

    for (const item of customItems) {
      const key = 'custom:' + item.toLowerCase().trim();
      map.set(key, {
        normalised: key,
        displayName: item,
        sources: [],
        category: 'pantry',
        isCustom: true,
        isBought: !!bought[key],
      });
    }

    const items = Array.from(map.values());
    items.sort((a, b) => {
      if (a.isBought !== b.isBought) return a.isBought ? 1 : -1;
      return a.displayName.localeCompare(b.displayName);
    });

    const byCategory: Record<IngredientCategory, AggregatedIngredient[]> = {
      proteins: [],
      produce: [],
      dairy: [],
      grains: [],
      pantry: [],
    };
    for (const item of items) {
      byCategory[item.category].push(item);
    }

    return byCategory;
  }, [start, end, plan, meals, bought, customItems]);
}
