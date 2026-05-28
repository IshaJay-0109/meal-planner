import { WeekGrid } from './WeekGrid';

export function PlannerTab() {
  return (
    <div>
      <h2 className="text-base font-bold text-gray-900 dark:text-gray-100 mb-4">Weekly Plan</h2>
      <WeekGrid />
      <div className="mt-6 card p-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Click any day to plan{' '}
          <span className="text-yellow-600 dark:text-yellow-400 font-medium">breakfast</span>,{' '}
          <span className="text-orange-600 dark:text-orange-400 font-medium">lunch</span>,{' '}
          <span className="text-green-600 dark:text-green-400 font-medium">dinner</span>, and{' '}
          <span className="text-purple-600 dark:text-purple-400 font-medium">snacks</span>.
          Planned meals automatically populate your Shopping list.
        </p>
      </div>
    </div>
  );
}
