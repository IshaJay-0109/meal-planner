import type { RecipeLink } from '../../types';
import { YouTubeThumbnail } from './YouTubeThumbnail';
import { InstagramPreview } from './InstagramPreview';

export function RecipeLinks({ links }: { links: RecipeLink[] }) {
  if (!links.length) return null;
  const yt = links.filter((l) => l.platform === 'youtube');
  const ig = links.filter((l) => l.platform === 'instagram');

  return (
    <div className="mt-3 space-y-2">
      {yt.length > 0 && (
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1.5 flex items-center gap-1">
            <span className="text-red-500">▶</span> YouTube
          </p>
          <div className="flex gap-2 flex-wrap">
            {yt.map((l) => <YouTubeThumbnail key={l.url} url={l.url} />)}
          </div>
        </div>
      )}
      {ig.length > 0 && (
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1.5 flex items-center gap-1">
            <span>📸</span> Instagram
          </p>
          <div className="flex gap-2 flex-wrap">
            {ig.map((l) => <InstagramPreview key={l.url} url={l.url} manualTitle={l.manualTitle ?? l.title} />)}
          </div>
        </div>
      )}
    </div>
  );
}
