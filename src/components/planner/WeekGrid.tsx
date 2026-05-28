import { useState } from 'react';
import { usePlanStore } from '../../store/usePlanStore';
import { DayColumn } from './DayColumn';
import { DayEditModal } from './DayEditModal';
import { weekRange, addDays, todayKey } from '../../utils/dateUtils';

export function WeekGrid() {
  const plan = usePlanStore((s) => s.plan);
  const [weekStart, setWeekStart] = useState(() => weekRange(new Date()).start);
  const [editing, setEditing] = useState<string | null>(null);

  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const today = todayKey();

  function prevWeek() { setWeekStart((s) => addDays(s, -7)); }
  function nextWeek() { setWeekStart((s) => addDays(s, 7)); }
  function goToday()  { setWeekStart(weekRange(new Date()).start); }

  const isCurrentWeek = days.includes(today);

  return (
    <div className="space-y-3">
      {/* Week nav */}
      <div className="flex items-center gap-2">
        <button onClick={prevWeek} className="btn-secondary px-2 py-1 text-sm">◀</button>
        <button onClick={nextWeek} className="btn-secondary px-2 py-1 text-sm">▶</button>
        {!isCurrentWeek && (
          <button onClick={goToday} className="btn-secondary px-3 py-1 text-xs">Today</button>
        )}
        <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">
          {new Date(weekStart + 'T00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          {' '}–{' '}
          {new Date(addDays(weekStart, 6) + 'T00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
        </span>
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((date) => (
          <DayColumn key={date} date={date} plan={plan[date]} onClick={() => setEditing(date)} />
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-400 dark:text-gray-600">
        <span className="flex items-center gap-1"><span className="w-2 h-1.5 rounded-full bg-yellow-400 dark:bg-yellow-500 inline-block" /> Breakfast</span>
        <span className="flex items-center gap-1"><span className="w-2 h-1.5 rounded-full bg-orange-400 dark:bg-orange-500 inline-block" /> Lunch box</span>
        <span className="flex items-center gap-1"><span className="w-2 h-1.5 rounded-full bg-green-400 dark:bg-green-500 inline-block" /> Dinner</span>
        <span className="flex items-center gap-1"><span className="w-2 h-1.5 rounded-full bg-purple-400 dark:bg-purple-500 inline-block" /> Snack</span>
        <span className="flex items-center gap-1 ml-auto text-accent font-medium">•g = daily protein</span>
      </div>

      <DayEditModal date={editing} onClose={() => setEditing(null)} />
    </div>
  );
}
