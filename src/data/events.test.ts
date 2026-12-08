import { describe, expect, it } from 'vitest';
import {
  compareEvents,
  groupEventsByMonth,
  timeToMinutes,
  todayInClubTimeZone,
  upcomingEvents,
} from './events';
import type { ClubEvent } from './types';

const ev = (date: string, title = date, startTime?: string): ClubEvent => ({
  title,
  type: 'Workshop',
  date,
  description: '',
  startTime,
});

describe('todayInClubTimeZone', () => {
  it('uses Ithaca time, not UTC, late in the evening', () => {
    // 2026-11-18 03:30 UTC is 2026-11-17 22:30 in New York (EST, UTC-5).
    expect(todayInClubTimeZone(new Date('2026-11-18T03:30:00Z'))).toBe('2026-11-17');
  });

  it('rolls over at local midnight', () => {
    expect(todayInClubTimeZone(new Date('2026-11-18T05:00:00Z'))).toBe('2026-11-18');
  });

  it('handles daylight saving time (EDT, UTC-4)', () => {
    expect(todayInClubTimeZone(new Date('2026-07-04T03:59:00Z'))).toBe('2026-07-03');
    expect(todayInClubTimeZone(new Date('2026-07-04T04:00:00Z'))).toBe('2026-07-04');
  });
});

describe('timeToMinutes', () => {
  it.each([
    ['12:00 AM', 0],
    ['7:30 AM', 450],
    ['12:00 PM', 720],
    ['7:05 PM', 1145],
  ])('%s -> %i', (time, minutes) => {
    expect(timeToMinutes(time)).toBe(minutes);
  });

  it('puts missing times first', () => {
    expect(timeToMinutes(undefined)).toBe(-1);
  });
});

describe('upcomingEvents', () => {
  const today = '2026-11-17';

  it('keeps events today and later, drops past events', () => {
    const result = upcomingEvents([ev('2026-11-16'), ev('2026-11-17'), ev('2026-11-18')], today);
    expect(result.map((e) => e.date)).toEqual(['2026-11-17', '2026-11-18']);
  });

  it('sorts ascending by date', () => {
    const result = upcomingEvents([ev('2027-01-10'), ev('2026-12-06'), ev('2026-11-22')], today);
    expect(result.map((e) => e.date)).toEqual(['2026-11-22', '2026-12-06', '2027-01-10']);
  });

  it('sorts same-day events by start time, AM before PM', () => {
    const result = upcomingEvents(
      [ev('2026-12-01', 'evening', '7:00 PM'), ev('2026-12-01', 'morning', '9:00 AM')],
      today,
    );
    expect(result.map((e) => e.title)).toEqual(['morning', 'evening']);
  });

  it('does not mutate the input', () => {
    const input = [ev('2026-12-06'), ev('2026-11-22')];
    upcomingEvents(input, today);
    expect(input.map((e) => e.date)).toEqual(['2026-12-06', '2026-11-22']);
  });

  it('returns an empty list when nothing is upcoming', () => {
    expect(upcomingEvents([ev('2026-01-01')], today)).toEqual([]);
  });
});

describe('compareEvents', () => {
  it('orders across year boundaries', () => {
    expect(compareEvents(ev('2026-12-31'), ev('2027-01-01'))).toBeLessThan(0);
  });
});

describe('groupEventsByMonth', () => {
  it('groups events chronologically by month and sorts events within each month', () => {
    const input = [
      ev('2027-01-12', 'later January'),
      ev('2026-12-02', 'December'),
      ev('2027-01-03', 'earlier January'),
      ev('2026-11-30', 'November'),
    ];

    expect(groupEventsByMonth(input)).toEqual([
      { month: 'November 2026', events: [ev('2026-11-30', 'November')] },
      { month: 'December 2026', events: [ev('2026-12-02', 'December')] },
      {
        month: 'January 2027',
        events: [ev('2027-01-03', 'earlier January'), ev('2027-01-12', 'later January')],
      },
    ]);
    expect(input.map((event) => event.title)).toEqual([
      'later January',
      'December',
      'earlier January',
      'November',
    ]);
  });

  it('keeps the same month in different years separate', () => {
    expect(
      groupEventsByMonth([ev('2027-01-01'), ev('2026-01-01')]).map((group) => group.month),
    ).toEqual(['January 2026', 'January 2027']);
  });
});
