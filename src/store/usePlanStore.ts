import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DayPlan, MealSlot, WorkoutEntry } from '../types';

interface PlanStore {
  plan: Record<string, DayPlan>;
  setDayPlan: (date: string, dayPlan: DayPlan) => void;
  setSlot: (date: string, slot: 'breakfast' | 'lunchBox' | 'dinner' | 'snack', mealSlot: MealSlot) => void;
  setWorkout: (date: string, workout: WorkoutEntry | undefined) => void;
  clearDay: (date: string) => void;
  setPlan: (plan: Record<string, DayPlan>) => void;
}

function emptyDay(date: string): DayPlan {
  return { date, breakfast: {}, lunchBox: {}, dinner: {}, snack: {} };
}

export const usePlanStore = create<PlanStore>()(
  persist(
    (set) => ({
      plan: {},
      setDayPlan: (date, dayPlan) =>
        set((s) => ({ plan: { ...s.plan, [date]: dayPlan } })),
      setSlot: (date, slot, mealSlot) =>
        set((s) => {
          const existing = s.plan[date] ?? emptyDay(date);
          return { plan: { ...s.plan, [date]: { ...existing, [slot]: mealSlot } } };
        }),
      setWorkout: (date, workout) =>
        set((s) => {
          const existing = s.plan[date] ?? emptyDay(date);
          return { plan: { ...s.plan, [date]: { ...existing, workout } } };
        }),
      clearDay: (date) =>
        set((s) => {
          const next = { ...s.plan };
          delete next[date];
          return { plan: next };
        }),
      setPlan: (plan) => set({ plan }),
    }),
    { name: 'fp.plan' },
  ),
);
