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
      <div className="flex gap-3 text-xs text-gray-400 dark:text-gray-600">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-orange-200 dark:bg-orange-900/60 inline-block" /> Lunch box</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-green-200 dark:bg-green-900/60 inline-block" /> Dinner</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-purple-200 dark:bg-purple-900/60 inline-block" /> Snack</span>
      </div>

      <DayEditModal date={editing} onClose={() => setEditing(null)} />
    </div>
  );
}
