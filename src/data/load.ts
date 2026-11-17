import {
  fetchCsv,
  sheetUrlFor,
  validateEvent,
  validateHighlight,
  validateRows,
  validateSighting,
  validateStat,
} from './sheets';
import type { ClubEvent, Highlight, Sighting, SheetRow, SheetTab, Stat } from './types';

type TabData = {
  events: ClubEvent[];
  highlights: Highlight[];
  stats: Stat[];
  sightings: Sighting[];
};

const TAB_NAMES: Record<SheetTab, string> = {
  events: 'Events',
  highlights: 'Highlights',
  stats: 'Stats',
  sightings: 'Sightings',
};

const validators = {
  events: validateEvent,
  highlights: validateHighlight,
  stats: validateStat,
  sightings: validateSighting,
};

// Fixtures are loaded lazily so they stay out of the main bundle when the sheet is configured.
const fixtures: Record<SheetTab, () => Promise<{ default: SheetRow[] }>> = {
  events: () => import('./fixtures/events.json'),
  highlights: () => import('./fixtures/highlights.json'),
  stats: () => import('./fixtures/stats.json'),
  sightings: () => import('./fixtures/sightings.json'),
};

async function fetchRows(tab: SheetTab): Promise<SheetRow[]> {
  const url = sheetUrlFor(tab, import.meta.env);
  if (url === null) return (await fixtures[tab]()).default;
  return fetchCsv(url);
}

/* In-memory cache for the session: each tab is fetched at most once per page load. */
const pending = new Map<SheetTab, Promise<unknown>>();
const resolved = new Map<SheetTab, unknown>();

export function getCached<K extends SheetTab>(tab: K): TabData[K] | undefined {
  return resolved.get(tab) as TabData[K] | undefined;
}

export function loadTab<K extends SheetTab>(tab: K): Promise<TabData[K]> {
  let promise = pending.get(tab) as Promise<TabData[K]> | undefined;
  if (!promise) {
    promise = fetchRows(tab).then((rows) => {
      const data = validateRows(rows, validators[tab] as never, TAB_NAMES[tab]) as TabData[K];
      resolved.set(tab, data);
      return data;
    });
    // On failure, forget the promise so the next page visit retries.
    promise.catch((err: unknown) => {
      pending.delete(tab);
      console.error(`[sheets] Could not load ${TAB_NAMES[tab]}:`, err);
    });
    pending.set(tab, promise);
  }
  return promise;
}
