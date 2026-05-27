import { buildSearchUrl, ALL_PLATFORMS, PLATFORM_LABELS } from '../../utils/ecommerceLinks';

const PLATFORM_ICONS: Record<string, string> = {
  blinkit:   '⚡',
  zepto:     '🟣',
  instamart: '🟠',
  amazon:    '📦',
};

export function PlatformLinks({ ingredientName }: { ingredientName: string }) {
  return (
    <div className="flex gap-1 flex-wrap">
      {ALL_PLATFORMS.map((platform) => (
        <a
          key={platform}
          href={buildSearchUrl(platform, ingredientName)}
          target="_blank"
          rel="noopener noreferrer"
          title={`Search on ${PLATFORM_LABELS[platform]}`}
          className="inline-flex items-center gap-0.5 text-xs px-1.5 py-0.5 rounded border border-gray-200 dark:border-gray-700 hover:border-accent dark:hover:border-accent bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
        >
          <span>{PLATFORM_ICONS[platform]}</span>
          <span className="hidden sm:inline">{PLATFORM_LABELS[platform]}</span>
        </a>
      ))}
    </div>
  );
}
