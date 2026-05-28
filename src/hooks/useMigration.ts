import { useEffect } from 'react';
import { useMealStore } from '../store/useMealStore';
import { usePlanStore } from '../store/usePlanStore';
import { useShoppingStore } from '../store/useShoppingStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { parseIngredient } from '../utils/ingredientParser';
import type { Meal, DayPlan } from '../types';

const MIGRATION_KEY = 'fp.migrated_v3';

export function useMigration() {
  const setMeals = useMealStore((s) => s.setMeals);
  const setPlan = usePlanStore((s) => s.setPlan);
  const setAll = useShoppingStore((s) => s.setAll);
  const updateSettings = useSettingsStore((s) => s.updateSettings);

  useEffect(() => {
    if (localStorage.getItem(MIGRATION_KEY) === '1') return;

    const rawMeals = localStorage.getItem('mp.meals');
    const rawDays = localStorage.getItem('mp.days');
    const rawBought = localStorage.getItem('mp.bought');
    const rawCustom = localStorage.getItem('mp.customShop');
    const rawGoal = localStorage.getItem('mp.proteinGoal');
    const rawTheme = localStorage.getItem('mp.theme');

    if (!rawMeals && !rawDays) {
      localStorage.setItem(MIGRATION_KEY, '1');
      return;
    }

    try {
      if (rawMeals) {
        const oldMeals = JSON.parse(rawMeals) as Array<Record<string, unknown>>;
        const newMeals: Meal[] = oldMeals.map((m) => {
          const oldType = m.type as string;
          const category: Meal['category'] =
            oldType === 'dinner' ? 'dinner' : 'lunchBox';
          const rawIngs: string[] = Array.isArray(m.ingredients) ? m.ingredients as string[] : [];
          const now = Date.now();
          return {
            id: m.id as string,
            name: m.name as string,
            category,
            protein: (m.protein as Meal['protein']) ?? 'mixed',
            proteinGrams: (m.proteinGrams as number) ?? (m.protein_grams as number) ?? 0,
            prepMins: (m.prepMins as number) ?? (m.prep_mins as number) ?? 0,
            difficulty: (m.difficulty as Meal['difficulty']) ?? 'easy',
            bestFor: (m.bestFor as Meal['bestFor']) ?? (m.best_for as Meal['bestFor']) ?? [],
            ingredients: rawIngs.map(parseIngredient),
            recipeLinks: m.youtubeUrl
              ? [{ platform: 'youtube' as const, url: m.youtubeUrl as string }]
              : [],
            rating: m.rating as number | undefined,
            createdAt: (m.createdAt as number) ?? now,
            updatedAt: now,
          };
        });
        setMeals(newMeals);
      }

      if (rawDays) {
        const oldDays = JSON.parse(rawDays) as Record<string, Record<string, unknown>>;
        const newPlan: Record<string, DayPlan> = {};
        for (const [date, data] of Object.entries(oldDays)) {
          if (!data) continue;
          const lunch = (data.lunch as Record<string, unknown>) ?? {};
          const dinner = (data.dinner as Record<string, unknown>) ?? {};
          const workout = data.workout as Record<string, unknown> | undefined;
          newPlan[date] = {
            date,
            breakfast: {},
            lunchBox: {
              mealId: (lunch.plannedId as string) ?? (lunch.actualId as string) ?? undefined,
              customName: lunch.customName as string | undefined,
              confirmedEaten: !!(lunch.actualId as string),
            },
            dinner: {
              mealId: (dinner.plannedId as string) ?? (dinner.actualId as string) ?? undefined,
              customName: dinner.customName as string | undefined,
              confirmedEaten: !!(dinner.actualId as string),
            },
            snack: {},
            workout: workout ? {
              type: (workout.type as Meal['bestFor'][number]) ?? 'other',
              customType: workout.customType as string | undefined,
              durationMin: workout.durationMin as number | undefined,
              notes: workout.notes as string | undefined,
            } : undefined,
          };
        }
        setPlan(newPlan);
      }

      if (rawBought && rawCustom) {
        const bought = JSON.parse(rawBought) as Record<string, boolean>;
        const custom = JSON.parse(rawCustom) as string[];
        setAll(bought, custom);
      }

      if (rawGoal) updateSettings({ proteinGoal: parseInt(rawGoal, 10) });
      if (rawTheme === 'dark') updateSettings({ theme: 'dark' });

      localStorage.setItem(MIGRATION_KEY, '1');
    } catch (e) {
      console.warn('v3 migration failed:', e);
      localStorage.setItem(MIGRATION_KEY, '1');
    }
  }, []);
}
