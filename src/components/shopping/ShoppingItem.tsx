import type { AggregatedIngredient } from '../../types';
import { useShoppingStore } from '../../store/useShoppingStore';
import { PlatformLinks } from './PlatformLinks';

interface Props {
  item: AggregatedIngredient;
}

export function ShoppingItem({ item }: Props) {
  const toggleBought = useShoppingStore((s) => s.toggleBought);
  const removeCustomItem = useShoppingStore((s) => s.removeCustomItem);

  return (
    <div className={`flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group ${item.isBought ? 'opacity-60' : ''}`}>
      <input
        type="checkbox"
        checked={item.isBought}
        onChange={() => toggleBought(item.normalised)}
        className="mt-0.5 h-4 w-4 accent-accent cursor-pointer flex-shrink-0"
      />
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-start gap-2">
          <span className={`text-sm ${item.isBought ? 'line-through text-gray-400 dark:text-gray-600' : 'text-gray-800 dark:text-gray-200'}`}>
            {item.displayName}
          </span>
          {item.isCustom && (
            <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-500 px-1.5 py-0.5 rounded">custom</span>
          )}
          {item.sources.length > 0 && (
            <span className="text-xs text-gray-400 dark:text-gray-600 flex-shrink-0">
              {item.sources.slice(0, 2).join(', ')}{item.sources.length > 2 ? ` +${item.sources.length - 2}` : ''}
            </span>
          )}
        </div>
        {!item.isBought && <PlatformLinks ingredientName={item.displayName.replace(/\s+\d[\d./]*\s*(g|kg|ml|l|cups?|tbsp|tsp).*$/i, '')} />}
      </div>
      {item.isCustom && (
        <button
          onClick={() => removeCustomItem(item.displayName)}
          className="opacity-0 group-hover:opacity-100 text-xs text-gray-400 hover:text-red-500 transition-all"
          title="Remove"
        >
          ✕
        </button>
      )}
    </div>
  );
}
