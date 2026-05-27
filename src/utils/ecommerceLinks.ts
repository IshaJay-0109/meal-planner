export type Platform = 'blinkit' | 'zepto' | 'instamart' | 'amazon';

export const PLATFORM_LABELS: Record<Platform, string> = {
  blinkit:   'Blinkit',
  zepto:     'Zepto',
  instamart: 'Instamart',
  amazon:    'Amazon',
};

export const PLATFORM_COLORS: Record<Platform, string> = {
  blinkit:   'bg-yellow-400 text-black',
  zepto:     'bg-purple-600 text-white',
  instamart: 'bg-orange-500 text-white',
  amazon:    'bg-amber-500 text-black',
};

const PATTERNS: Record<Platform, (q: string) => string> = {
  blinkit:   (q) => `https://blinkit.com/s/?q=${encodeURIComponent(q)}`,
  zepto:     (q) => `https://www.zeptonow.com/search?query=${encodeURIComponent(q)}`,
  instamart: (q) => `https://www.swiggy.com/instamart/search?query=${encodeURIComponent(q)}`,
  amazon:    (q) => `https://www.amazon.in/s?k=${encodeURIComponent(q)}`,
};

export function buildSearchUrl(platform: Platform, ingredientName: string): string {
  const clean = ingredientName.replace(/[/\\|,]/g, ' ').replace(/\s+/g, ' ').trim();
  return PATTERNS[platform](clean);
}

export const ALL_PLATFORMS: Platform[] = ['blinkit', 'zepto', 'instamart', 'amazon'];
