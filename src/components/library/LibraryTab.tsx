import { useState, useMemo } from 'react';
import { useMealStore } from '../../store/useMealStore';
import { MealCard } from './MealCard';
import { MealFormModal } from './MealFormModal';
import type { Meal, MealCategory } from '../../types';

export function LibraryTab() {
  const meals = useMealStore((s) => s.meals);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState<MealCategory | ''>('');
  const [filterProtein, setFilterProtein] = useState('');
  const [filterMaxPrep, setFilterMaxPrep] = useState('');
  const [editing, setEditing] = useState<Meal | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  const filtered = useMemo(() => {
    return meals.filter((m) => {
      if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterCat && m.category !== filterCat) return false;
      if (filterProtein && m.protein !== filterProtein) return false;
      if (filterMaxPrep && m.prepMins > parseInt(filterMaxPrep, 10)) return false;
      return true;
    });
  }, [meals, search, filterCat, filterProtein, filterMaxPrep]);

  const byCategory = useMemo(() => ({
    breakfast: filtered.filter((m) => m.category === 'breakfast'),
    lunchBox: filtered.filter((m) => m.category === 'lunchBox'),
    dinner: filtered.filter((m) => m.category === 'dinner'),
    snack: filtered.filter((m) => m.category === 'snack'),
  }), [filtered]);

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <input
          className="input-base flex-1 min-w-40"
          placeholder="Search meals…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="input-base w-auto" value={filterCat} onChange={(e) => setFilterCat(e.target.value as MealCategory | '')}>
          <option value="">All categories</option>
          <option value="breakfast">Breakfast</option>
          <option value="lunchBox">Lunch Box</option>
          <option value="dinner">Dinner</option>
          <option value="snack">Snack</option>
        </select>
        <select className="input-base w-auto" value={filterProtein} onChange={(e) => setFilterProtein(e.target.value)}>
          <option value="">All proteins</option>
          {['chicken','paneer','egg','fish','tofu','lentils','mixed'].map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <select className="input-base w-auto" value={filterMaxPrep} onChange={(e) => setFilterMaxPrep(e.target.value)}>
          <option value="">Any prep time</option>
          <option value="10">≤10 min</option>
          <option value="15">≤15 min</option>
          <option value="20">≤20 min</option>
          <option value="30">≤30 min</option>
        </select>
        <button onClick={() => setAddOpen(true)} className="btn-primary text-sm whitespace-nowrap">+ Add meal</button>
      </div>

      {/* Sections */}
      {([['breakfast', '🌅 Breakfasts',   'text-yellow-600 dark:text-yellow-400'],
         ['lunchBox',  '🍱 Lunch Boxes',  'text-orange-600 dark:text-orange-400'],
         ['dinner',    '🍽️ Dinners',      'text-green-600 dark:text-green-400'],
         ['snack',     '⚡ Quick Snacks', 'text-purple-600 dark:text-purple-400']] as const).map(([cat, label, cls]) => {
        const items = byCategory[cat];
        if (!items.length) return null;
        return (
          <section key={cat}>
            <h2 className={`text-sm font-bold mb-2 ${cls}`}>{label} <span className="text-gray-400 font-normal">({items.length})</span></h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((m) => (
                <MealCard key={m.id} meal={m} onEdit={(m) => setEditing(m)} />
              ))}
            </div>
          </section>
        );
      })}

      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <p className="text-4xl mb-2">🍽️</p>
          <p>No meals match your filters</p>
        </div>
      )}

      <MealFormModal open={addOpen} onClose={() => setAddOpen(false)} />
      <MealFormModal open={!!editing} onClose={() => setEditing(null)} editing={editing} />
    </div>
  );
}
