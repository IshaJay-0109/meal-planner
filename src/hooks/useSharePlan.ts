import { useMealStore } from '../store/useMealStore';
import { usePlanStore } from '../store/usePlanStore';
import { useShoppingStore } from '../store/useShoppingStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { compress, decompress } from '../utils/compressor';
import type { SharePayload } from '../types';

const PARAM = 'plan';

export function useSharePlan() {
  const meals = useMealStore((s) => s.meals);
  const plan = usePlanStore((s) => s.plan);
  const customItems = useShoppingStore((s) => s.customItems);
  const settings = useSettingsStore((s) => s.settings);

  function buildPayload(): SharePayload {
    return {
      v: 1,
      meals,
      plan,
      customShoppingItems: customItems,
      settings: { proteinGoal: settings.proteinGoal, housemateName: settings.housemateName },
      exportedAt: Date.now(),
      exportedBy: settings.housemateName,
    };
  }

  function buildShareUrl(): string {
    const encoded = compress(buildPayload());
    const url = new URL(window.location.href);
    url.search = '';
    url.searchParams.set(PARAM, encoded);
    return url.toString();
  }

  function exportJson(): void {
    const payload = buildPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `meal-plan-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return { buildShareUrl, exportJson, buildPayload };
}

export function extractPayloadFromUrl(): SharePayload | null {
  const params = new URLSearchParams(window.location.search);
  const encoded = params.get(PARAM);
  if (!encoded) return null;
  const payload = decompress<SharePayload>(encoded);
  if (!payload || payload.v !== 1) return null;
  return payload;
}

export function parsePayloadFromString(str: string): SharePayload | null {
  str = str.trim();
  // Try as compressed URL param
  try {
    const url = new URL(str);
    const encoded = url.searchParams.get(PARAM);
    if (encoded) return decompress<SharePayload>(encoded);
  } catch {}
  // Try direct decompress
  const direct = decompress<SharePayload>(str);
  if (direct && direct.v === 1) return direct;
  // Try raw JSON
  try {
    const json = JSON.parse(str) as SharePayload;
    if (json.v === 1 && Array.isArray(json.meals)) return json;
  } catch {}
  return null;
}
