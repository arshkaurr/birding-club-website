import Papa from 'papaparse';
import { toImageUrl } from './images';
import {
  EVENT_TYPES,
  HIGHLIGHT_KINDS,
  type ClubEvent,
  type Highlight,
  type Sighting,
  type SheetRow,
  type SheetTab,
  type Stat,
} from './types';

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

export type SheetEnv = Partial<Record<keyof ImportMetaEnv, string | undefined>>;

const GID_VARS: Record<SheetTab, keyof ImportMetaEnv> = {
  events: 'VITE_SHEET_GID_EVENTS',
  highlights: 'VITE_SHEET_GID_HIGHLIGHTS',
  stats: 'VITE_SHEET_GID_STATS',
  sightings: 'VITE_SHEET_GID_SIGHTINGS',
};

/**
 * Returns the published-CSV URL for a tab, or null when fixtures should be used
 * (VITE_USE_FIXTURES=true, or the pub ID / that tab's gid is missing).
 */
export function sheetUrlFor(tab: SheetTab, env: SheetEnv): string | null {
  if (env.VITE_USE_FIXTURES?.trim().toLowerCase() === 'true') return null;
  const pubId = env.VITE_SHEET_PUB_ID?.trim();
  const gid = env[GID_VARS[tab]]?.trim();
  if (!pubId || !gid) return null;
  return `https://docs.google.com/spreadsheets/d/e/${encodeURIComponent(pubId)}/pub?gid=${encodeURIComponent(gid)}&single=true&output=csv`;
}

/* ------------------------------------------------------------------ */
/* CSV                                                                 */
/* ------------------------------------------------------------------ */

/** Parse CSV text with a header row into row objects. Headers are trimmed and lowercased. */
export function parseCsv(text: string): SheetRow[] {
  const result = Papa.parse<SheetRow>(text, {
    header: true,
    skipEmptyLines: 'greedy',
    transformHeader: (h) => h.trim().toLowerCase(),
  });
  return result.data;
}

/* ------------------------------------------------------------------ */
/* Field helpers                                                       */
/* ------------------------------------------------------------------ */

type Result<T> = { ok: true; value: T } | { ok: false; reason: string };
type Validator<T> = (row: SheetRow, warnings: string[]) => Result<T> | 'skip';

const ok = <T>(value: T): Result<T> => ({ ok: true, value });
const fail = (reason: string): Result<never> => ({ ok: false, reason });

const text = (row: SheetRow, key: string): string => (row[key] ?? '').trim();
const optional = (s: string): string | undefined => (s === '' ? undefined : s);

/** TRUE (any case) means published. Google Sheets checkboxes export as TRUE/FALSE. */
export function isPublished(row: SheetRow): boolean {
  return text(row, 'published').toUpperCase() === 'TRUE';
}

/**
 * Normalise a date cell to YYYY-MM-DD. Accepts YYYY-MM-DD, and M/D/YYYY because
 * Sheets reformats date cells that way when the column isn't plain text.
 */
export function normalizeDate(raw: string): string | null {
  const s = raw.trim();
  let y: number, m: number, d: number;
  let match = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (match) {
    [y, m, d] = [Number(match[1]), Number(match[2]), Number(match[3])];
  } else if ((match = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))) {
    [m, d, y] = [Number(match[1]), Number(match[2]), Number(match[3])];
  } else {
    return null;
  }
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) {
    return null; // e.g. 2026-02-30
  }
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

/** Normalise "7:30 am" / "07:30 AM" / "7:30PM" to "7:30 AM". */
export function normalizeTime(raw: string): string | null {
  const match = raw.trim().match(/^(1[0-2]|0?[1-9]):([0-5]\d)\s*([AaPp])\.?[Mm]\.?$/);
  if (!match) return null;
  return `${Number(match[1])}:${match[2]} ${match[3].toUpperCase()}M`;
}

export function normalizeUrl(raw: string): string | null {
  try {
    const url = new URL(raw.trim());
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}

function matchOption<T extends string>(raw: string, options: readonly T[]): T | null {
  const lower = raw.trim().toLowerCase();
  return options.find((o) => o.toLowerCase() === lower) ?? null;
}

/** Optional field: blank is fine, an invalid value is dropped with a warning. */
function optionalField(
  row: SheetRow,
  key: string,
  normalize: (raw: string) => string | null,
  warnings: string[],
): string | undefined {
  const raw = text(row, key);
  if (raw === '') return undefined;
  const value = normalize(raw);
  if (value === null) warnings.push(`ignored invalid ${key} "${raw}"`);
  return value ?? undefined;
}

/* ------------------------------------------------------------------ */
/* Row validators                                                      */
/* ------------------------------------------------------------------ */

export const validateEvent: Validator<ClubEvent> = (row, warnings) => {
  if (!isPublished(row)) return 'skip';
  const title = text(row, 'title');
  if (!title) return fail('missing title');
  const type = matchOption(text(row, 'type'), EVENT_TYPES);
  if (!type) return fail(`type must be one of ${EVENT_TYPES.join(', ')}`);
  const date = normalizeDate(text(row, 'date'));
  if (!date) return fail(`date "${text(row, 'date')}" is not YYYY-MM-DD`);
  return ok({
    title,
    type,
    date,
    startTime: optionalField(row, 'start_time', normalizeTime, warnings),
    endTime: optionalField(row, 'end_time', normalizeTime, warnings),
    location: optional(text(row, 'location')),
    description: text(row, 'description'),
    signupUrl: optionalField(row, 'signup_url', normalizeUrl, warnings),
  });
};

export const validateHighlight: Validator<Highlight> = (row, warnings) => {
  if (!isPublished(row)) return 'skip';
  const title = text(row, 'title');
  if (!title) return fail('missing title');
  const date = normalizeDate(text(row, 'date'));
  if (!date) return fail(`date "${text(row, 'date')}" is not YYYY-MM-DD`);
  const kind = matchOption(text(row, 'kind'), HIGHLIGHT_KINDS);
  if (!kind) return fail(`kind must be one of ${HIGHLIGHT_KINDS.join(', ')}`);
  const image = optionalField(row, 'image_url', normalizeUrl, warnings);
  return ok({
    title,
    date,
    kind,
    summary: text(row, 'summary'),
    imageUrl: image ? toImageUrl(image) : undefined,
    linkUrl: optionalField(row, 'link_url', normalizeUrl, warnings),
  });
};

export const validateStat: Validator<Stat> = (row) => {
  const key = text(row, 'key');
  if (!key) return fail('missing key');
  const rawValue = text(row, 'value').replace(/,/g, '');
  const value = Number(rawValue);
  if (rawValue === '' || !Number.isFinite(value))
    return fail(`value "${rawValue}" is not a number`);
  return ok({ key, value, label: text(row, 'label') });
};

export const validateSighting: Validator<Sighting> = (row) => {
  const weekStart = normalizeDate(text(row, 'week_start'));
  if (!weekStart) return fail(`week_start "${text(row, 'week_start')}" is not YYYY-MM-DD`);
  const rawCount = text(row, 'count');
  const count = Number(rawCount);
  if (rawCount === '' || !Number.isInteger(count) || count < 0) {
    return fail(`count "${rawCount}" is not a whole number`);
  }
  return ok({ weekStart, count });
};

/**
 * Run a validator over every row. Unpublished rows are skipped silently (they're drafts);
 * invalid rows are skipped with a console warning naming the tab and sheet row number.
 * Never throws.
 */
export function validateRows<T>(
  rows: SheetRow[],
  validate: Validator<T>,
  tabName: string,
  warn: (msg: string) => void = console.warn,
): T[] {
  const out: T[] = [];
  rows.forEach((row, i) => {
    const sheetRow = i + 2; // +1 for header, +1 for 1-based rows
    const warnings: string[] = [];
    let result: Result<T> | 'skip';
    try {
      result = validate(row, warnings);
    } catch (err) {
      result = fail(String(err));
    }
    if (result === 'skip') return;
    if (!result.ok) {
      warn(`[sheets] ${tabName} row ${sheetRow} skipped: ${result.reason}`);
      return;
    }
    for (const w of warnings) warn(`[sheets] ${tabName} row ${sheetRow}: ${w}`);
    out.push(result.value);
  });
  return out;
}

/* ------------------------------------------------------------------ */
/* Fetch                                                               */
/* ------------------------------------------------------------------ */

export async function fetchCsv(url: string, fetchImpl: typeof fetch = fetch): Promise<SheetRow[]> {
  const res = await fetchImpl(url);
  if (!res.ok) throw new Error(`Sheet request failed: ${res.status} ${res.statusText}`);
  const body = await res.text();
  // An unpublished sheet returns an HTML sign-in page instead of CSV.
  if (/^\s*<(!doctype|html)/i.test(body)) {
    throw new Error('Sheet returned HTML, not CSV. Is the tab published to the web as CSV?');
  }
  return parseCsv(body);
}
