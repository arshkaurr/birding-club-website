/**
 * Types for content that comes from the Google Sheet.
 * Field names are camelCase here; the sheet columns are snake_case (see README).
 */

export const EVENT_TYPES = ['Workshop', 'Field Trip', 'Social', 'Meeting'] as const;
export type EventType = (typeof EVENT_TYPES)[number];

/** Named ClubEvent (not Event) so it doesn't shadow the DOM's Event type. */
export type ClubEvent = {
  title: string;
  type: EventType;
  /** YYYY-MM-DD */
  date: string;
  /** h:mm AM/PM */
  startTime?: string;
  /** h:mm AM/PM */
  endTime?: string;
  location?: string;
  description: string;
  signupUrl?: string;
};

export const HIGHLIGHT_KINDS = ['Event recap', 'Research', 'Tips'] as const;
export type HighlightKind = (typeof HIGHLIGHT_KINDS)[number];

export type Highlight = {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  kind: HighlightKind;
  summary: string;
  /** Already converted with toImageUrl, safe to put in <img src>. */
  imageUrl?: string;
  linkUrl?: string;
};

export type Stat = {
  key: string;
  value: number;
  label: string;
};

export type Sighting = {
  /** YYYY-MM-DD, first day of the week */
  weekStart: string;
  count: number;
};

/** A raw CSV row: header -> cell text. */
export type SheetRow = Record<string, string | undefined>;

export type SheetTab = 'events' | 'highlights' | 'stats' | 'sightings';

export type AsyncData<T> = {
  data: T;
  loading: boolean;
  error: Error | null;
};
