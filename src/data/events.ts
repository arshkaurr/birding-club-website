import type { ClubEvent } from './types';
import { formatMonth } from './format';

export const CLUB_TIME_ZONE = 'America/New_York';

/** Today's date in Ithaca as YYYY-MM-DD, regardless of the visitor's time zone. */
export function todayInClubTimeZone(now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: CLUB_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** "7:30 AM" -> minutes after midnight. Missing times sort first (all-day). */
export function timeToMinutes(time?: string): number {
  const match = time?.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/);
  if (!match) return -1;
  const hours = (Number(match[1]) % 12) + (match[3] === 'PM' ? 12 : 0);
  return hours * 60 + Number(match[2]);
}

export function compareEvents(a: ClubEvent, b: ClubEvent): number {
  return a.date.localeCompare(b.date) || timeToMinutes(a.startTime) - timeToMinutes(b.startTime);
}

/** Events on or after `today` (YYYY-MM-DD, America/New_York), soonest first. */
export function upcomingEvents(events: ClubEvent[], today: string): ClubEvent[] {
  return events.filter((e) => e.date >= today).sort(compareEvents);
}

/** Groups events by month in chronological order without mutating the input. */
export function groupEventsByMonth(events: ClubEvent[]): { month: string; events: ClubEvent[] }[] {
  const groups = new Map<string, ClubEvent[]>();
  for (const event of [...events].sort(compareEvents)) {
    const month = formatMonth(event.date);
    const monthEvents = groups.get(month) ?? [];
    monthEvents.push(event);
    groups.set(month, monthEvents);
  }
  return Array.from(groups, ([month, monthEvents]) => ({ month, events: monthEvents }));
}
