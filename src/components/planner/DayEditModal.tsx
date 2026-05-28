import { useState, useEffect } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import type { DayPlan, MealSlot, WorkoutEntry, WorkoutType, MealCategory } from '../../types';
import { useMealStore } from '../../store/useMealStore';
import { usePlanStore } from '../../store/usePlanStore';
import { formatKey } from '../../utils/dateUtils';
import { useToast } from '../layout/Toast';

interface Props {
  date: string | null;
  onClose: () => void;
}

const WORKOUT_TYPES: Array<{ id: WorkoutType; label: string; icon: string }> = [
  { id: 'strength', label: 'Strength', icon: '💪' },
  { id: 'hiit',     label: 'HIIT',     icon: '⚡' },
  { id: 'cardio',   label: 'Cardio',   icon: '🏃' },
  { id: 'yoga',     label: 'Yoga',     icon: '🧘' },
  { id: 'rest',     label: 'Rest',     icon: '💤' },
  { id: 'other',    label: 'Other',    icon: '🏅' },
];


function SlotPicker({ label, slot, value, onChange, meals }: {
  label: string;
  slot: 'breakfast' | 'lunchBox' | 'dinner' | 'snack';
  value: MealSlot;
  onChange: (s: MealSlot) => void;
  meals: ReturnType<typeof useMealStore.getState>['meals'];
}) {
  const pool = meals.filter((m) => m.category === slot);
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{label}</label>
      <select
        className="input-base"
        value={value.mealId ?? ''}
        onChange={(e) => onChange({ ...value, mealId: e.target.value || undefined, customName: undefined })}
      >
        <option value="">— not planned —</option>
        {pool.map((m) => (
          <option key={m.id} value={m.id}>{m.name} · {m.proteinGrams}g · {m.prepMins}min</option>
        ))}
      </select>
      {/* Only show custom name input when no library meal is selected */}
      {!value.mealId && (
        <input
          className="input-base text-xs"
          placeholder="Or type a custom meal name…"
          value={value.customName ?? ''}
          onChange={(e) => onChange({ ...value, customName: e.target.value || undefined })}
        />
      )}
      {value.customName && !value.mealId && (
        <p className="text-[10px] text-amber-500 dark:text-amber-400 flex items-center gap-1">
          ✨ Will be saved to your library automatically
        </p>
      )}
    </div>
  );
}

export function DayEditModal({ date, onClose }: Props) {
  const meals = useMealStore((s) => s.meals);
  const addMeal = useMealStore((s) => s.addMeal);
  const plan = usePlanStore((s) => s.plan);
  const setDayPlan = usePlanStore((s) => s.setDayPlan);
  const clearDay = usePlanStore((s) => s.clearDay);
  const toast = useToast();

  const [breakfast, setBreakfast] = useState<MealSlot>({});
  const [lunchBox, setLunchBox] = useState<MealSlot>({});
  const [dinner, setDinner] = useState<MealSlot>({});
  const [snack, setSnack] = useState<MealSlot>({});
  const [workout, setWorkout] = useState<Partial<WorkoutEntry>>({});

  useEffect(() => {
    if (!date) return;
    const day = plan[date];
    setBreakfast(day?.breakfast ?? {});
    setLunchBox(day?.lunchBox ?? {});
    setDinner(day?.dinner ?? {});
    setSnack(day?.snack ?? {});
    setWorkout(day?.workout ?? {});
  }, [date, plan]);

  /** Auto-promote a custom name → library entry, returns updated MealSlot */
  function promoteCustomName(slot: MealSlot, category: MealCategory): MealSlot {
    const name = slot.customName?.trim();
    if (!name || slot.mealId) return slot;

    // Reuse existing library entry if name matches (case-insensitive)
    const existing = meals.find((m) => m.name.toLowerCase() === name.toLowerCase());
    if (existing) {
      return { mealId: existing.id, confirmedEaten: slot.confirmedEaten };
    }

    // Create a new minimal library entry
    const newMeal = addMeal({
      name,
      category,
      protein: 'mixed',
      proteinGrams: 0,
      prepMins: 0,
      difficulty: 'easy',
      bestFor: [],
      ingredients: [],
      recipeLinks: [],
    });

    return { mealId: newMeal.id, confirmedEaten: slot.confirmedEaten };
  }

  function save() {
    if (!date) return;

    // Promote any custom-named slots to library entries
    const slotsIn = [
      { data: breakfast, category: 'breakfast' as MealCategory, set: setBreakfast },
      { data: lunchBox,  category: 'lunchBox'  as MealCategory, set: setLunchBox },
      { data: dinner,    category: 'dinner'    as MealCategory, set: setDinner },
      { data: snack,     category: 'snack'     as MealCategory, set: setSnack },
    ];

    const promoted: MealSlot[] = slotsIn.map(({ data, category }) =>
      promoteCustomName(data, category)
    );

    const autoAdded = slotsIn.filter(({ data }) => data.customName && !data.mealId).length;

    const [finalBreakfast, finalLunchBox, finalDinner, finalSnack] = promoted;

    const hasWorkout = !!(workout.type);
    const dayPlan: DayPlan = {
      date,
      breakfast: finalBreakfast,
      lunchBox:  finalLunchBox,
      dinner:    finalDinner,
      snack:     finalSnack,
      workout: hasWorkout ? (workout as WorkoutEntry) : undefined,
    };

    setDayPlan(date, dayPlan);

    if (autoAdded > 0) {
      toast.show(`Saved · ${autoAdded} new meal${autoAdded > 1 ? 's' : ''} added to library ✨`);
    } else {
      toast.show('Saved');
    }
    onClose();
  }

  if (!date) return null;

  return (
    <Dialog.Root open={!!date} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="card w-full max-w-md max-h-[90vh] overflow-y-auto p-5 space-y-4">
            <Dialog.Title className="text-base font-bold text-gray-900 dark:text-gray-100">
              {formatKey(date, { weekday: 'long', month: 'long', day: 'numeric' })}
            </Dialog.Title>

            <SlotPicker label="🌅 Breakfast" slot="breakfast" value={breakfast} onChange={setBreakfast} meals={meals} />
            <SlotPicker label="🍱 Lunch Box" slot="lunchBox" value={lunchBox} onChange={setLunchBox} meals={meals} />
            <SlotPicker label="🍽️ Dinner" slot="dinner" value={dinner} onChange={setDinner} meals={meals} />
            <SlotPicker label="⚡ Snack" slot="snack" value={snack} onChange={setSnack} meals={meals} />

            {/* Workout */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Workout</label>
              <div className="flex flex-wrap gap-1.5">
                {WORKOUT_TYPES.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWorkout((p) => ({ ...p, type: p.type === w.id ? undefined : w.id }))}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors
                      ${workout.type === w.id
                        ? 'bg-accent text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                  >
                    {w.icon} {w.label}
                  </button>
                ))}
              </div>
              {workout.type && (
                <div className="flex gap-2">
                  <input type="number" className="input-base w-24" placeholder="min" min={0}
                    value={workout.durationMin ?? ''}
                    onChange={(e) => setWorkout((p) => ({ ...p, durationMin: parseInt(e.target.value, 10) || undefined }))} />
                  <input className="input-base flex-1" placeholder="Notes (e.g. push day, 5km run)"
                    value={workout.notes ?? ''}
                    onChange={(e) => setWorkout((p) => ({ ...p, notes: e.target.value || undefined }))} />
                </div>
              )}
            </div>

            <div className="flex justify-between gap-2 pt-2">
              <button onClick={() => { clearDay(date); toast.show('Day cleared'); onClose(); }} className="text-sm text-red-500 hover:underline">Clear day</button>
              <div className="flex gap-2">
                <button onClick={onClose} className="btn-secondary text-sm">Cancel</button>
                <button onClick={save} className="btn-primary text-sm">Save</button>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
