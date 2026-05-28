import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Meal } from '../types';
import { SEED_MEALS } from '../constants/seedMeals';

interface MealStore {
  meals: Meal[];
  addMeal: (meal: Omit<Meal, 'id' | 'createdAt' | 'updatedAt'>) => Meal;
  updateMeal: (id: string, patch: Partial<Meal>) => void;
  deleteMeal: (id: string) => void;
  getMealById: (id: string) => Meal | undefined;
  setMeals: (meals: Meal[]) => void;
}

function uid() {
  return 'm_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export const useMealStore = create<MealStore>()(
  persist(
    (set, get) => ({
      meals: SEED_MEALS,
      addMeal: (partial) => {
        const now = Date.now();
        const meal: Meal = { ...partial, id: uid(), createdAt: now, updatedAt: now } as Meal;
        set((s) => ({ meals: [...s.meals, meal] }));
        return meal;
      },
      updateMeal: (id, patch) => {
        set((s) => ({
          meals: s.meals.map((m) => m.id === id ? { ...m, ...patch, updatedAt: Date.now() } : m),
        }));
      },
      deleteMeal: (id) => set((s) => ({ meals: s.meals.filter((m) => m.id !== id) })),
      getMealById: (id) => get().meals.find((m) => m.id === id),
      setMeals: (meals) => set({ meals }),
    }),
    { name: 'fp.meals' },
  ),
);
