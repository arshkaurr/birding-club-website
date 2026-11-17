import { useEffect, useMemo, useState } from 'react';
import { compareEvents, todayInClubTimeZone, upcomingEvents } from './events';
import { getCached, loadTab } from './load';
import type { AsyncData, ClubEvent, Highlight, Sighting, SheetTab, Stat } from './types';

/**
 * Data hooks. Every hook returns { data, loading, error } and never throws.
 * When `error` is set, render <EmptyState> instead of the section.
 */

function useTab<T>(tab: SheetTab): AsyncData<T[]> {
  const [state, setState] = useState<AsyncData<T[]>>(() => {
    const cached = getCached(tab) as T[] | undefined;
    return cached
      ? { data: cached, loading: false, error: null }
      : { data: [], loading: true, error: null };
  });

  useEffect(() => {
    if (getCached(tab)) return;
    let cancelled = false;
    loadTab(tab).then(
      (data) => {
        if (!cancelled) setState({ data: data as T[], loading: false, error: null });
      },
      (err: unknown) => {
        if (!cancelled) {
          setState({
            data: [],
            loading: false,
            error: err instanceof Error ? err : new Error(String(err)),
          });
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, [tab]);

  return state;
}

/** All published events, oldest first. */
export function useEvents(): AsyncData<ClubEvent[]> {
  const result = useTab<ClubEvent>('events');
  const data = useMemo(() => [...result.data].sort(compareEvents), [result.data]);
  return { ...result, data };
}

/** Events dated today or later (America/New_York), soonest first. Pass `limit` to cap the list. */
export function useUpcomingEvents(limit?: number): AsyncData<ClubEvent[]> {
  const result = useTab<ClubEvent>('events');
  const today = todayInClubTimeZone();
  const data = useMemo(() => {
    const upcoming = upcomingEvents(result.data, today);
    return limit === undefined ? upcoming : upcoming.slice(0, limit);
  }, [result.data, today, limit]);
  return { ...result, data };
}

/** The soonest upcoming event, or null if none. */
export function useNextEvent(): AsyncData<ClubEvent | null> {
  const result = useUpcomingEvents(1);
  return { ...result, data: result.data[0] ?? null };
}

/** Published highlights, newest first. */
export function useHighlights(): AsyncData<Highlight[]> {
  const result = useTab<Highlight>('highlights');
  const data = useMemo(
    () => [...result.data].sort((a, b) => b.date.localeCompare(a.date)),
    [result.data],
  );
  return { ...result, data };
}

/** Stats in sheet order. */
export function useStats(): AsyncData<Stat[]> {
  return useTab<Stat>('stats');
}

/** Weekly sightings, oldest week first. */
export function useSightings(): AsyncData<Sighting[]> {
  const result = useTab<Sighting>('sightings');
  const data = useMemo(
    () => [...result.data].sort((a, b) => a.weekStart.localeCompare(b.weekStart)),
    [result.data],
  );
  return { ...result, data };
}
