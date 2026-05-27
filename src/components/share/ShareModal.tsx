import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { useSharePlan, parsePayloadFromString } from '../../hooks/useSharePlan';
import { useMealStore } from '../../store/useMealStore';
import { usePlanStore } from '../../store/usePlanStore';
import { useShoppingStore } from '../../store/useShoppingStore';
import { useToast } from '../layout/Toast';
import type { SharePayload } from '../../types';

interface Props {
  open: boolean;
  onClose: () => void;
}

type ShareTab = 'export' | 'import';

export function ShareModal({ open, onClose }: Props) {
  const { buildShareUrl, exportJson } = useSharePlan();
  const [activeTab, setActiveTab] = useState<ShareTab>('export');
  const [copied, setCopied] = useState(false);
  const [importText, setImportText] = useState('');
  const [importedPayload, setImportedPayload] = useState<SharePayload | null>(null);
  const [importMode, setImportMode] = useState<'replace' | 'merge'>('merge');
  const toast = useToast();

  const setMeals = useMealStore((s) => s.setMeals);
  const currentMeals = useMealStore((s) => s.meals);
  const setPlan = usePlanStore((s) => s.setPlan);
  const currentPlan = usePlanStore((s) => s.plan);
  const setAll = useShoppingStore((s) => s.setAll);

  function copyLink() {
    const url = buildShareUrl();
    navigator.clipboard.writeText(url)
      .then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); })
      .catch(() => toast.show('Copy failed', 'error'));
  }

  function parseImport() {
    const payload = parsePayloadFromString(importText);
    if (!payload) { toast.show('Could not parse plan — check the text', 'error'); return; }
    setImportedPayload(payload);
  }

  function applyImport() {
    if (!importedPayload) return;
    if (importMode === 'replace') {
      setMeals(importedPayload.meals);
      setPlan(importedPayload.plan);
      setAll({}, importedPayload.customShoppingItems);
    } else {
      const existing = new Set(currentMeals.map((m) => m.id));
      const merged = [...currentMeals, ...importedPayload.meals.filter((m) => !existing.has(m.id))];
      setMeals(merged);
      setPlan({ ...currentPlan, ...importedPayload.plan });
    }
    toast.show('Plan imported successfully');
    setImportedPayload(null);
    setImportText('');
    onClose();
  }

  function handleFileImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImportText(ev.target?.result as string ?? '');
    };
    reader.readAsText(file);
  }

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="card w-full max-w-md p-5 space-y-4">
            <Dialog.Title className="text-lg font-bold text-gray-900 dark:text-gray-100">Share Plan</Dialog.Title>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 dark:border-gray-800">
              {(['export', 'import'] as ShareTab[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={`px-4 py-2 text-sm capitalize ${activeTab === t ? 'tab-active' : 'tab-inactive'}`}
                >
                  {t === 'export' ? '📤 Export' : '📥 Import'}
                </button>
              ))}
            </div>

            {activeTab === 'export' ? (
              <div className="space-y-3">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Share your full meal plan + library with housemates.
                </p>
                <div className="flex gap-2">
                  <button onClick={copyLink} className="btn-primary text-sm flex-1">
                    {copied ? '✓ Copied!' : '🔗 Copy share link'}
                  </button>
                  <button onClick={exportJson} className="btn-secondary text-sm">
                    ⬇ JSON
                  </button>
                </div>
                <p className="text-xs text-gray-400">
                  The link contains your full plan compressed into the URL — safe to share via WhatsApp or iMessage.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Paste a share link or drag-in a .json file from a housemate.
                </p>
                <textarea
                  className="input-base resize-none"
                  rows={4}
                  placeholder="Paste the share URL or JSON here…"
                  value={importText}
                  onChange={(e) => { setImportText(e.target.value); setImportedPayload(null); }}
                />
                <div className="flex items-center gap-2">
                  <label className="btn-secondary text-sm cursor-pointer">
                    📎 Select file
                    <input type="file" accept=".json" onChange={handleFileImport} className="hidden" />
                  </label>
                  <button onClick={parseImport} className="btn-primary text-sm">Parse</button>
                </div>

                {importedPayload && (
                  <div className="space-y-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/50 rounded-xl p-3">
                    <p className="text-sm text-green-700 dark:text-green-300">
                      ✓ Found plan from <strong>{importedPayload.exportedBy}</strong> with{' '}
                      {importedPayload.meals.length} meals and{' '}
                      {Object.keys(importedPayload.plan).length} planned days.
                    </p>
                    <div className="flex gap-2">
                      {(['merge', 'replace'] as const).map((m) => (
                        <button
                          key={m}
                          onClick={() => setImportMode(m)}
                          className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors ${importMode === m ? 'bg-accent text-white border-accent' : 'btn-secondary'}`}
                        >
                          {m === 'merge' ? '🔀 Merge' : '🔄 Replace all'}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500">
                      {importMode === 'merge' ? 'New meals added, days overlaid on top of yours.' : 'Your current plan will be fully replaced.'}
                    </p>
                    <button onClick={applyImport} className="btn-primary text-sm w-full">Apply import</button>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end">
              <button onClick={onClose} className="btn-secondary text-sm">Close</button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
