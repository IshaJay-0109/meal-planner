import type { AggregatedIngredient, IngredientCategory } from '../../types';
import { ShoppingItem } from './ShoppingItem';

const SECTION_META: Record<IngredientCategory, { label: string; icon: string }> = {
  proteins: { label: 'Proteins',   icon: '🥩' },
  produce:  { label: 'Produce',    icon: '🥬' },
  dairy:    { label: 'Dairy',      icon: '🥛' },
  grains:   { label: 'Grains',     icon: '🌾' },
  pantry:   { label: 'Pantry',     icon: '🥫' },
};

interface Props {
  category: IngredientCategory;
  items: AggregatedIngredient[];
}

export function ShoppingSection({ category, items }: Props) {
  if (!items.length) return null;
  const { label, icon } = SECTION_META[category];
  const done = items.filter((i) => i.isBought).length;

  return (
    <div>
      <div className="flex items-center gap-2 px-3 py-2">
        <span>{icon}</span>
        <span className="text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400">{label}</span>
        <span className="text-xs text-gray-400">{done}/{items.length}</span>
      </div>
      <div className="space-y-0.5">
        {items.map((item) => <ShoppingItem key={item.normalised} item={item} />)}
      </div>
    </div>
  );
}
