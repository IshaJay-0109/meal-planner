import { useState, useEffect } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import type { Meal, MealCategory, RecipeLink } from '../../types';
import { useMealStore } from '../../store/useMealStore';
import { parseIngredient } from '../../utils/ingredientParser';
import { useToast } from '../layout/Toast';

interface Props {
  open: boolean;
  onClose: () => void;
  editing?: Meal | null;
}

const EMPTY: Partial<Meal> = {
  name: '', category: 'lunchBox', protein: 'chicken', proteinGrams: 25,
  prepMins: 20, difficulty: 'easy', bestFor: [], ingredients: [], recipeLinks: [],
};

export function MealFormModal({ open, onClose, editing }: Props) {
  const { addMeal, updateMeal } = useMealStore();
  const toast = useToast();

  const [form, setForm] = useState<Partial<Meal>>(EMPTY);
  const [ingText, setIngText] = useState('');
  const [ytUrl, setYtUrl] = useState('');
  const [igUrl, setIgUrl] = useState('');
  const [igTitle, setIgTitle] = useState('');

  useEffect(() => {
    if (editing) {
      setForm(editing);
      setIngText(editing.ingredients.map((i) => i.raw).join('\n'));
      const yt = editing.recipeLinks.find((l) => l.platform === 'youtube');
      const ig = editing.recipeLinks.find((l) => l.platform === 'instagram');
      setYtUrl(yt?.url ?? '');
      setIgUrl(ig?.url ?? '');
      setIgTitle(ig?.manualTitle ?? ig?.title ?? '');
    } else {
      setForm(EMPTY);
      setIngText('');
      setYtUrl('');
      setIgUrl('');
      setIgTitle('');
    }
  }, [editing, open]);

  function save() {
    if (!form.name?.trim()) { toast.show('Meal name is required', 'error'); return; }

    const ingredients = ingText.split('\n').map((l) => l.trim()).filter(Boolean).map(parseIngredient);
    const recipeLinks: RecipeLink[] = [];
    if (ytUrl.trim()) recipeLinks.push({ platform: 'youtube', url: ytUrl.trim() });
    if (igUrl.trim()) recipeLinks.push({ platform: 'instagram', url: igUrl.trim(), manualTitle: igTitle.trim() || undefined });

    const payload = { ...form, ingredients, recipeLinks } as Omit<Meal, 'id' | 'createdAt' | 'updatedAt'>;

    if (editing) {
      updateMeal(editing.id, payload);
      toast.show('Meal updated');
    } else {
      addMeal(payload);
      toast.show('Meal added to library');
    }
    onClose();
  }

  const f = (k: keyof Meal, v: unknown) => setForm((p) => ({ ...p, [k]: v }));

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="card w-full max-w-lg max-h-[90vh] overflow-y-auto p-5 space-y-4">
            <Dialog.Title className="text-lg font-bold text-gray-900 dark:text-gray-100">
              {editing ? 'Edit Meal' : 'Add New Meal'}
            </Dialog.Title>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="text-xs text-gray-500 mb-1 block">Meal name *</label>
                <input className="input-base" value={form.name ?? ''} onChange={(e) => f('name', e.target.value)} placeholder="e.g. Paneer tikka wrap" />
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1 block">Category</label>
                <select className="input-base" value={form.category} onChange={(e) => f('category', e.target.value as MealCategory)}>
                  <option value="breakfast">Breakfast</option>
                  <option value="lunchBox">Lunch Box</option>
                  <option value="dinner">Dinner</option>
                  <option value="snack">Snack</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1 block">Protein source</label>
                <select className="input-base" value={form.protein} onChange={(e) => f('protein', e.target.value)}>
                  {['chicken','paneer','egg','fish','tofu','lentils','mixed'].map((p) => (
                    <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1 block">Protein (g)</label>
                <input type="number" className="input-base" min={0} value={form.proteinGrams ?? 0} onChange={(e) => f('proteinGrams', parseInt(e.target.value, 10))} />
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1 block">Prep time (min)</label>
                <input type="number" className="input-base" min={0} value={form.prepMins ?? 0} onChange={(e) => f('prepMins', parseInt(e.target.value, 10))} />
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1 block">Difficulty</label>
                <select className="input-base" value={form.difficulty} onChange={(e) => f('difficulty', e.target.value)}>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-500 mb-1 block">Ingredients (one per line)</label>
              <textarea
                className="input-base resize-none"
                rows={4}
                value={ingText}
                onChange={(e) => setIngText(e.target.value)}
                placeholder={'chicken breast 500g\ntomatoes\nonion\ngaram masala'}
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">Recipe Links</p>
              <div>
                <label className="text-xs text-gray-500 mb-1 block flex items-center gap-1"><span className="text-red-500">▶</span> YouTube URL</label>
                <input className="input-base" type="url" value={ytUrl} onChange={(e) => setYtUrl(e.target.value)} placeholder="https://youtube.com/watch?v=..." />
                <p className="text-xs text-gray-400 mt-0.5">Thumbnail and title will auto-fetch</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block flex items-center gap-1"><span>📸</span> Instagram URL</label>
                <input className="input-base" type="url" value={igUrl} onChange={(e) => setIgUrl(e.target.value)} placeholder="https://instagram.com/p/..." />
              </div>
              {igUrl && (
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Instagram post title <span className="text-gray-400">(copy from the post)</span></label>
                  <input className="input-base" value={igTitle} onChange={(e) => setIgTitle(e.target.value)} placeholder="e.g. Crispy paneer by @whatscooking" />
                  <p className="text-xs text-gray-400 mt-0.5">Instagram doesn't allow auto-fetch — paste the title here</p>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button onClick={onClose} className="btn-secondary text-sm">Cancel</button>
              <button onClick={save} className="btn-primary text-sm">{editing ? 'Save changes' : 'Add meal'}</button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
