/** Display helpers for dates stored as YYYY-MM-DD. Formatted in UTC so the day never shifts. */

function toUtcDate(date: string): Date {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function fmt(date: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...options }).format(toUtcDate(date));
}

/** "Sat 7 Nov" */
export const formatShortDate = (date: string) =>
  fmt(date, { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '');

/** "Saturday 7 November 2026" */
export const formatLongDate = (date: string) =>
  fmt(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(',', '');

/** "November 2026" */
export const formatMonth = (date: string) => fmt(date, { month: 'long', year: 'numeric' });

/** "7:30 AM – 10:00 AM", "7:30 AM", or "" */
export function formatTimeRange(start?: string, end?: string): string {
  if (start && end) return `${start} – ${end}`;
  return start ?? '';
}
