import { useState } from 'react';
import { useShoppingStore } from '../../store/useShoppingStore';
import { useShoppingAggregator } from '../../hooks/useShoppingAggregator';
import { weekRange, addDays, todayKey } from '../../utils/dateUtils';
import { ShoppingSection } from './ShoppingSection';
import { useToast } from '../layout/Toast';
import type { IngredientCategory } from '../../types';

const ORDER: IngredientCategory[] = ['proteins', 'produce', 'dairy', 'grains', 'pantry'];

export function ShoppingTab() {
  const today = todayKey();
  const defaultStart = weekRange(new Date()).start;
  const defaultEnd = addDays(defaultStart, 6);

  const [start, setStart] = useState(defaultStart);
  const [end, setEnd]   = useState(defaultEnd);
  const [customItem, setCustomItem] = useState('');

  const { clearBought, addCustomItem } = useShoppingStore();
  const byCategory = useShoppingAggregator(start, end);
  const toast = useToast();

  const allItems = ORDER.flatMap((cat) => byCategory[cat]);
  const totalItems = allItems.length;
  const doneItems = allItems.filter((i) => i.isBought).length;

  function copyList() {
    const lines: string[] = [];
    for (const cat of ORDER) {
      const items = byCategory[cat].filter((i) => !i.isBought);
      if (items.length) {
        lines.push(`\n${cat.toUpperCase()}`);
        items.forEach((i) => lines.push(`- ${i.displayName}`));
      }
    }
    if (!lines.length) { toast.show('All items checked off!'); return; }
    const header = `Shopping list (${start} → ${end})\n`;
    navigator.clipboard.writeText(header + lines.join('\n'))
      .then(() => toast.show('Copied to clipboard'))
      .catch(() => toast.show('Copy failed', 'error'));
  }

  function shareWhatsApp() {
    const lines: string[] = [`🛒 Shopping list (${start} → ${end})\n`];
    for (const cat of ORDER) {
      const items = byCategory[cat].filter((i) => !i.isBought);
      if (items.length) {
        lines.push(`*${cat.toUpperCase()}*`);
        items.forEach((i) => lines.push(`• ${i.displayName}`));
        lines.push('');
      }
    }
    const text = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/?text=${text}`, '_blank');
  }

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="card p-4 flex flex-wrap gap-3 items-end">
        <div>
          <label className="text-xs text-gray-500 mb-1 block">From</label>
          <input type="date" className="input-base" value={start} onChange={(e) => setStart(e.target.value)} />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">To</label>
          <input type="date" className="input-base" value={end} onChange={(e) => setEnd(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => { setStart(defaultStart); setEnd(defaultEnd); }} className="btn-secondary text-xs py-1.5">This week</button>
          <button onClick={() => { setStart(today); setEnd(addDays(today, 6)); }} className="btn-secondary text-xs py-1.5">Next 7 days</button>
        </div>
        <div className="ml-auto flex gap-2 flex-wrap">
          <button onClick={copyList} className="btn-secondary text-xs py-1.5">📋 Copy</button>
          <button onClick={shareWhatsApp} className="btn-secondary text-xs py-1.5">💬 WhatsApp</button>
          <button onClick={() => { clearBought(); toast.show('All unchecked'); }} className="btn-secondary text-xs py-1.5 text-red-500">Uncheck all</button>
        </div>
      </div>

      {/* Progress */}
      {totalItems > 0 && (
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-gray-200 dark:bg-gray-800 rounded-full h-2">
            <div className="bg-accent2 h-2 rounded-full transition-all" style={{ width: `${(doneItems / totalItems) * 100}%` }} />
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">{doneItems}/{totalItems} done</span>
        </div>
      )}

      {/* Lists */}
      <div className="card divide-y divide-gray-100 dark:divide-gray-800">
        {ORDER.map((cat) => <ShoppingSection key={cat} category={cat} items={byCategory[cat]} />)}
        {totalItems === 0 && (
          <div className="py-12 text-center text-gray-400 dark:text-gray-600">
            <p className="text-3xl mb-2">🛒</p>
            <p className="text-sm">No planned meals in this range.</p>
            <p className="text-xs mt-1">Plan meals in the Planner tab first.</p>
          </div>
        )}
      </div>

      {/* Add custom */}
      <div className="card p-4">
        <label className="text-xs font-semibold text-gray-500 mb-2 block">Add custom item</label>
        <div className="flex gap-2">
          <input
            className="input-base flex-1"
            placeholder="e.g. olive oil, lemons, tea bags"
            value={customItem}
            onChange={(e) => setCustomItem(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { addCustomItem(customItem.trim()); setCustomItem(''); } }}
          />
          <button
            onClick={() => { if (customItem.trim()) { addCustomItem(customItem.trim()); setCustomItem(''); } }}
            className="btn-primary text-sm px-3"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
