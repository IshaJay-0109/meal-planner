import type { MealCategory } from '../../types';

const CATEGORY_STYLES: Record<MealCategory, string> = {
  breakfast: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  lunchBox:  'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  dinner:    'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  snack:     'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
};

const CATEGORY_LABELS: Record<MealCategory, string> = {
  breakfast: 'Breakfast',
  lunchBox:  'Lunch Box',
  dinner:    'Dinner',
  snack:     'Snack',
};

export function CategoryPill({ category }: { category: MealCategory }) {
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CATEGORY_STYLES[category]}`}>
      {CATEGORY_LABELS[category]}
    </span>
  );
}

export function TagPill({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 ${className}`}>
      {children}
    </span>
  );
}
