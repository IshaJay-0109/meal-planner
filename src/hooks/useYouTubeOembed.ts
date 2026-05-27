import { useState, useEffect } from 'react';
import type { OembedCache } from '../types';

const CACHE_KEY = 'fp.oembed_cache';
const TTL = 7 * 24 * 60 * 60 * 1000;

function readCache(): OembedCache {
  try { return JSON.parse(localStorage.getItem(CACHE_KEY) ?? '{}'); } catch { return {}; }
}
function writeCache(cache: OembedCache) {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch {}
}

export interface OembedResult {
  title: string;
  thumbnailUrl: string;
}

export function useYouTubeOembed(url: string | undefined): {
  data: OembedResult | null;
  loading: boolean;
} {
  const [data, setData] = useState<OembedResult | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!url) { setData(null); return; }

    const cache = readCache();
    const hit = cache[url];
    if (hit && Date.now() - hit.fetchedAt < TTL) {
      setData({ title: hit.title, thumbnailUrl: hit.thumbnailUrl });
      return;
    }

    setLoading(true);
    const endpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;
    fetch(endpoint)
      .then((r) => r.json())
      .then((json) => {
        const result: OembedResult = {
          title: json.title ?? '',
          thumbnailUrl: json.thumbnail_url ?? '',
        };
        setData(result);
        const updated = readCache();
        updated[url] = { ...result, fetchedAt: Date.now() };
        writeCache(updated);
      })
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading };
}
