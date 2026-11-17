import { describe, expect, it, vi } from 'vitest';
import {
  fetchCsv,
  normalizeDate,
  normalizeTime,
  parseCsv,
  sheetUrlFor,
  validateEvent,
  validateHighlight,
  validateRows,
  validateSighting,
  validateStat,
} from './sheets';

const EVENTS_CSV = `title,type,date,start_time,end_time,location,description,signup_url,published
Sapsucker Woods Bird Walk,Field Trip,2026-11-21,7:30 AM,10:00 AM,Sapsucker Woods,"A morning walk, all levels.",https://cornell.campusgroups.com/x,TRUE
Draft event,Workshop,2026-11-25,,,,,,FALSE
,Workshop,2026-11-25,,,,,,TRUE
Bad type,Picnic,2026-11-25,,,,,,TRUE
Bad date,Social,Nov 25,,,,,,TRUE
Sloppy but ok, workshop ,11/5/2026,7:00 pm,9:00pm,,Desc,not a url,true
`;

const run = <T>(csv: string, v: Parameters<typeof validateRows<T>>[1]) => {
  const warn = vi.fn();
  const data = validateRows(parseCsv(csv), v, 'Test', warn);
  return { data, warn, messages: warn.mock.calls.map((c) => String(c[0])) };
};

describe('parseCsv', () => {
  it('parses quoted fields containing commas', () => {
    const rows = parseCsv(EVENTS_CSV);
    expect(rows[0].description).toBe('A morning walk, all levels.');
  });

  it('trims and lowercases headers', () => {
    expect(parseCsv(' Title , PUBLISHED \nA,TRUE\n')[0]).toEqual({ title: 'A', published: 'TRUE' });
  });

  it('skips blank lines', () => {
    expect(parseCsv('key,value\n\na,1\n,\n')).toHaveLength(1);
  });

  it('returns no rows for an empty sheet', () => {
    expect(parseCsv('')).toEqual([]);
  });
});

describe('validateRows with events', () => {
  it('keeps only valid, published rows', () => {
    const { data } = run(EVENTS_CSV, validateEvent);
    expect(data.map((e) => e.title)).toEqual(['Sapsucker Woods Bird Walk', 'Sloppy but ok']);
  });

  it('maps snake_case columns to the ClubEvent shape', () => {
    const { data } = run(EVENTS_CSV, validateEvent);
    expect(data[0]).toEqual({
      title: 'Sapsucker Woods Bird Walk',
      type: 'Field Trip',
      date: '2026-11-21',
      startTime: '7:30 AM',
      endTime: '10:00 AM',
      location: 'Sapsucker Woods',
      description: 'A morning walk, all levels.',
      signupUrl: 'https://cornell.campusgroups.com/x',
    });
  });

  it('normalises case, M/D/YYYY dates and time formatting', () => {
    const sloppy = run(EVENTS_CSV, validateEvent).data[1];
    expect(sloppy.type).toBe('Workshop');
    expect(sloppy.date).toBe('2026-11-05');
    expect(sloppy.startTime).toBe('7:00 PM');
    expect(sloppy.endTime).toBe('9:00 PM');
    expect(sloppy.location).toBeUndefined();
  });

  it('drops an invalid optional URL but keeps the row', () => {
    const { data, messages } = run(EVENTS_CSV, validateEvent);
    expect(data[1].signupUrl).toBeUndefined();
    expect(messages).toContain('[sheets] Test row 7: ignored invalid signup_url "not a url"');
  });

  it('warns once per invalid row with its sheet row number, not for drafts', () => {
    const { messages } = run(EVENTS_CSV, validateEvent);
    expect(messages.filter((m) => m.includes('skipped'))).toEqual([
      '[sheets] Test row 4 skipped: missing title',
      '[sheets] Test row 5 skipped: type must be one of Workshop, Field Trip, Social, Meeting',
      '[sheets] Test row 6 skipped: date "Nov 25" is not YYYY-MM-DD',
    ]);
  });

  it('treats a missing published column as unpublished', () => {
    const { data, warn } = run('title,type,date\nA,Workshop,2026-11-21\n', validateEvent);
    expect(data).toEqual([]);
    expect(warn).not.toHaveBeenCalled();
  });

  it('does not throw on rows with missing cells', () => {
    expect(() => run('title,published\nOnly a title,TRUE\n', validateEvent)).not.toThrow();
  });
});

describe('validateRows with highlights', () => {
  const csv = `title,date,kind,summary,image_url,link_url,published
Warbler walk,2026-05-02,event recap,Great morning.,https://drive.google.com/file/d/1AbCdEfGhIjKlMnOp/view?usp=sharing,https://ebird.org,TRUE
Bad kind,2026-05-02,Gossip,,,,TRUE
`;

  it('converts Drive image links and validates kind', () => {
    const { data, messages } = run(csv, validateHighlight);
    expect(data).toHaveLength(1);
    expect(data[0].kind).toBe('Event recap');
    expect(data[0].imageUrl).toBe(
      'https://drive.google.com/thumbnail?id=1AbCdEfGhIjKlMnOp&sz=w1000',
    );
    expect(messages[0]).toMatch(/row 3 skipped: kind must be one of/);
  });
});

describe('validateRows with stats', () => {
  it('parses numbers, including thousands separators', () => {
    const { data } = run(
      'key,value,label\nmembers,252,Registered members\nbig,"1,204",Big\nbad,lots,Bad\n',
      validateStat,
    );
    expect(data).toEqual([
      { key: 'members', value: 252, label: 'Registered members' },
      { key: 'big', value: 1204, label: 'Big' },
    ]);
  });
});

describe('validateRows with sightings', () => {
  it('requires a date and a non-negative whole count', () => {
    const { data } = run(
      'week_start,count\n2026-09-20,6\n2026-09-27,-1\nsoon,3\n2026-10-04,2.5\n2026-10-11,0\n',
      validateSighting,
    );
    expect(data).toEqual([
      { weekStart: '2026-09-20', count: 6 },
      { weekStart: '2026-10-11', count: 0 },
    ]);
  });
});

describe('normalizeDate', () => {
  it.each([
    ['2026-11-07', '2026-11-07'],
    ['2026-1-7', '2026-01-07'],
    ['11/7/2026', '2026-11-07'],
    ['2026-02-30', null],
    ['7 Nov 2026', null],
    ['', null],
  ])('%s -> %s', (input, expected) => {
    expect(normalizeDate(input)).toBe(expected);
  });
});

describe('normalizeTime', () => {
  it.each([
    ['7:30 AM', '7:30 AM'],
    ['07:30 am', '7:30 AM'],
    ['12:00PM', '12:00 PM'],
    ['7:30 p.m.', '7:30 PM'],
    ['19:30', null],
    ['13:00 PM', null],
  ])('%s -> %s', (input, expected) => {
    expect(normalizeTime(input)).toBe(expected);
  });
});

describe('sheetUrlFor', () => {
  const env = {
    VITE_SHEET_PUB_ID: '2PACX-abc',
    VITE_SHEET_GID_EVENTS: '0',
    VITE_SHEET_GID_STATS: '123',
  };

  it('builds the published CSV URL', () => {
    expect(sheetUrlFor('stats', env)).toBe(
      'https://docs.google.com/spreadsheets/d/e/2PACX-abc/pub?gid=123&single=true&output=csv',
    );
  });

  it('accepts gid 0', () => {
    expect(sheetUrlFor('events', env)).toContain('gid=0&');
  });

  it('returns null (use fixtures) when a gid is missing', () => {
    expect(sheetUrlFor('highlights', env)).toBeNull();
  });

  it('returns null when VITE_USE_FIXTURES is true', () => {
    expect(sheetUrlFor('stats', { ...env, VITE_USE_FIXTURES: 'true' })).toBeNull();
  });
});

describe('fetchCsv', () => {
  const respond = (body: string, status = 200) =>
    vi.fn().mockResolvedValue(new Response(body, { status })) as unknown as typeof fetch;

  it('parses a CSV response', async () => {
    await expect(fetchCsv('u', respond('key,value\na,1\n'))).resolves.toEqual([
      { key: 'a', value: '1' },
    ]);
  });

  it('rejects on HTTP errors', async () => {
    await expect(fetchCsv('u', respond('nope', 404))).rejects.toThrow('404');
  });

  it('rejects when Google returns an HTML page instead of CSV', async () => {
    await expect(fetchCsv('u', respond('<!DOCTYPE html><html>'))).rejects.toThrow(/published/);
  });
});
