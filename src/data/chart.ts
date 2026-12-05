const MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const DAY_MS = 86_400_000;

/** Parse YYYY-MM-DD as UTC so the user's timezone can't shift the day. */
export function parseISODate(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/** "2026-11-08" -> "NOV 8 – 14"; crosses months -> "NOV 29 – DEC 5". */
export function formatWeekRange(weekStart: string): string {
  const start = parseISODate(weekStart);
  const end = new Date(start.getTime() + 6 * DAY_MS);
  const sm = MONTHS[start.getUTCMonth()];
  const em = MONTHS[end.getUTCMonth()];
  return sm === em
    ? `${sm} ${start.getUTCDate()} – ${end.getUTCDate()}`
    : `${sm} ${start.getUTCDate()} – ${em} ${end.getUTCDate()}`;
}

/** Maps a value from the domain to the range. Works for inverted ranges (SVG y-axis). */
export function linearScale(domain: [number, number], range: [number, number]) {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  return (v: number) =>
    d1 === d0 ? (r0 + r1) / 2 : r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
}

/** A "nice" step size (1, 2, 5 x 10^n) so gridlines land on round numbers. */
export function niceStep(max: number, targetTicks = 4): number {
  if (max <= 0) return 1;
  const raw = max / targetTicks;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const frac = raw / pow;
  const nice = frac <= 1 ? 1 : frac <= 2 ? 2 : frac <= 5 ? 5 : 10;
  return nice * pow;
}

/** Gridline values from 0 up to a round number >= max. */
export function yTicks(max: number, targetTicks = 4): number[] {
  const step = niceStep(max, targetTicks);
  const top = Math.ceil(max / step) * step || step;
  const ticks: number[] = [];
  for (let v = 0; v <= top; v += step) ticks.push(v);
  return ticks;
}

/** Which x-axis labels to show. Never more than maxLabels, always includes the latest. */
export function visibleLabelIndices(n: number, maxLabels: number): number[] {
  if (n <= 0 || maxLabels <= 0) return [];
  if (n <= maxLabels) return Array.from({ length: n }, (_, i) => i);
  if (maxLabels === 1) return [n - 1];
  const step = Math.ceil((n - 1) / (maxLabels - 1));
  const out: number[] = [];
  for (let i = n - 1; i >= 0; i -= step) out.unshift(i);
  return out;
}