export function dateKey(y: number, m: number, d: number): string {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export function todayKey(): string {
  const t = new Date();
  return dateKey(t.getFullYear(), t.getMonth(), t.getDate());
}

export function parseKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function formatKey(key: string, opts?: Intl.DateTimeFormatOptions): string {
  return parseKey(key).toLocaleDateString(undefined, opts ?? { weekday: 'short', month: 'short', day: 'numeric' });
}

export function weekRange(date: Date, startMonday = true): { start: string; end: string } {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const dow = startMonday ? (d.getDay() + 6) % 7 : d.getDay();
  const start = new Date(d);
  start.setDate(start.getDate() - dow);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  return {
    start: dateKey(start.getFullYear(), start.getMonth(), start.getDate()),
    end: dateKey(end.getFullYear(), end.getMonth(), end.getDate()),
  };
}

export function addDays(key: string, n: number): string {
  const d = parseKey(key);
  d.setDate(d.getDate() + n);
  return dateKey(d.getFullYear(), d.getMonth(), d.getDate());
}

export function daysInRange(start: string, end: string): string[] {
  const days: string[] = [];
  let cur = start;
  while (cur <= end) {
    days.push(cur);
    cur = addDays(cur, 1);
  }
  return days;
}
