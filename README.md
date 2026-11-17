# Cornell Birding Club website

Vite + React + TypeScript + Tailwind, deployed on Vercel. There is no backend: officers edit a
**Google Sheet**, and the site reads the published CSV in the visitor's browser.

The design outline is in [`docs/birding-club-outline.pdf`](docs/birding-club-outline.pdf).

## Setup

Node 20+ is required.

```bash
npm ci
cp .env.example .env.local   # fixtures mode is on by default
npm run dev                  # http://localhost:5173
```

| Script            | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Dev server with hot reload                    |
| `npm run build`   | Typecheck and build to `dist/`                |
| `npm run preview` | Serve the production build locally            |
| `npm run test`    | Unit tests (Vitest)                           |
| `npm run lint`    | ESLint                                        |
| `npm run format`  | Prettier (write). `format:check` only checks. |

> If `npm install` fails with `Cannot read properties of null (reading 'edgesOut')`, that's a bug
> in npm 10. Use `npm ci` (installs from the lockfile), or run `npx npm@11 install`.

## Environment variables

All are read at build time (`VITE_` prefix) and are safe to expose: the sheet is already public.

| Variable                    | Purpose                                                                                             |
| --------------------------- | --------------------------------------------------------------------------------------------------- |
| `VITE_SHEET_PUB_ID`         | ID from the sheet's _Publish to web_ URL: `https://docs.google.com/spreadsheets/d/e/<THIS>/pubhtml` |
| `VITE_SHEET_GID_EVENTS`     | `gid` of the Events tab (the number after `gid=` in the tab's URL)                                  |
| `VITE_SHEET_GID_HIGHLIGHTS` | `gid` of the Highlights tab                                                                         |
| `VITE_SHEET_GID_STATS`      | `gid` of the Stats tab                                                                              |
| `VITE_SHEET_GID_SIGHTINGS`  | `gid` of the Sightings tab                                                                          |
| `VITE_USE_FIXTURES`         | `true` = use local sample data instead of the sheet                                                 |
| `VITE_FORMSPREE_ENDPOINT`   | Contact form endpoint, e.g. `https://formspree.io/f/xxxxxxxx`                                       |

## Fixtures mode

Sample data lives in `src/data/fixtures/*.json`. It's stored in the **same shape as sheet rows**
(snake_case columns, string values, `published` column), so it goes through the same validation
as live data.

Fixtures are used when `VITE_USE_FIXTURES=true`, **or** when the pub ID or a tab's gid is missing
(per tab, so you can connect one tab at a time).

The fixture events are dated Nov 2026 – Jan 2027. Once those dates pass, "upcoming" sections will
be empty in fixtures mode; bump the dates in `fixtures/events.json`.

## How the sheet connects

```
Google Sheet tab ──(File > Share > Publish to web, CSV)──> public CSV URL
     │
src/data/sheets.ts   fetch CSV, parse (papaparse), validate each row
src/data/load.ts     pick sheet vs fixtures, cache per tab for the session
src/data/hooks.ts    useEvents, useUpcomingEvents, useNextEvent, useHighlights, useStats, useSightings
     │
pages                { data, loading, error } -> components
```

- **Invalid rows are skipped** with a `console.warn` naming the tab and sheet row number
  (e.g. `[sheets] Events row 7 skipped: date "Nov 25" is not YYYY-MM-DD`). Rows with
  `published` not `TRUE` are skipped silently (they're drafts). A bad optional field
  (time, URL) is dropped and the row is kept.
- Validation is forgiving where Sheets tends to reformat things: dropdown values are matched
  case-insensitively, dates may be `YYYY-MM-DD` or `M/D/YYYY`, times like `7:30 pm` are normalised
  to `7:30 PM`, and stats accept `1,204`.
- **Pages never crash on sheet errors.** Hooks return `error`; pages render `<EmptyState>`
  (e.g. "Events coming soon. Check GroupMe for updates.").
- "Upcoming" means `date >= today` in **America/New_York**, regardless of the visitor's time zone.
- Google caches published CSVs, so officer edits take a few minutes to show up.

### Sheet schema

Row 1 of each tab is the header and must match exactly.

**Events**: `title`, `type` (Workshop | Field Trip | Social | Meeting), `date` (YYYY-MM-DD),
`start_time`, `end_time` (h:mm AM/PM, optional), `location`, `description`, `signup_url`,
`published` (TRUE/FALSE)

**Highlights**: `title`, `date`, `kind` (Event recap | Research | Tips), `summary`, `image_url`
(optional, Google Drive share links OK), `link_url`, `published`

**Stats**: `key`, `value`, `label` (keys: `members`, `events_hosted`, `participants`, `species`)

**Sightings**: `week_start` (YYYY-MM-DD), `count`

### Images

- **Team photos**: `public/images/team/`, referenced from `src/content/team.ts`
  (e.g. `photo: '/images/team/jane-doe.jpg'`). Updated each semester.
- **Highlight images**: a URL in the sheet. Google Drive share links are converted by
  `toImageUrl()` in `src/data/images.ts` to `https://drive.google.com/thumbnail?id=…&sz=w1000`.
  The Drive file must be shared as _Anyone with the link can view_.

## What lives where

```
src/
  app/          router.tsx, Layout.tsx (Header, page, CtaBand, Footer)
  components/   shared UI; import from '../../components'
  content/      hardcoded content that changes once a semester or less:
                site.ts, links.ts, team.ts, faq.ts
  data/         sheet fetching, validation, hooks, fixtures
  pages/        one folder per page owner
  styles/       Tailwind entry
tailwind.config.ts   design tokens (colours, fonts, spacing, radius)
```

**Changes often → Google Sheet** (events, highlights, stats, sightings).
**Changes rarely → `src/content/`** (team, FAQ, contact info, links), edited by the dev team.

## Deploy (Vercel)

1. Import the GitHub repo in Vercel. The framework preset is **Vite** (build `npm run build`,
   output `dist`).
2. Add the env vars above in _Project Settings → Environment Variables_ for Production and
   Preview. Leave `VITE_USE_FIXTURES` unset (or `false`) in production.
3. `vercel.json` rewrites every path to `index.html` so deep links like `/events` work.
4. Every PR gets a preview URL automatically.

Env vars are baked in at build time: after changing one, redeploy.

## Team

| #   | Owner    | Scope                                                                                                   |
| --- | -------- | ------------------------------------------------------------------------------------------------------- |
| 1   | Arshdeep | Scaffolding, shared components, design tokens, reviews, deploy                                          |
| 2   | TBD      | Google Sheet setup (tabs, dropdowns, protected headers, publish), officer guide, Formspree contact form |
| 3   | TBD      | Home page                                                                                               |
| 4   | TBD      | Events & Research: next event, upcoming list, Google Calendar link, Research & Citizen Science          |
| 5   | TBD      | Highlights: Event Highlights grid on `/events`, refining `HighlightCard`                                |
| 6   | TBD      | Meet the Team: e-board grid, election banner, Recent Sightings chart                                    |
| 7   | TBD      | Join Us page (steps, what to expect, tools, FAQ) + Contact page (mailing list, Message Us form)         |

See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow.

## Open questions

- **Events source**: should events also be pulled from the club's existing Google Calendar?
  Current choice: the sheet, with a link to the calendar.
- **Sightings chart**: entered weekly in the sheet for now. Check whether the eBird API exposes
  the club's own checklists before automating.
- **Placeholders** in `src/content/links.ts` and `src/content/site.ts`: mailing list URL,
  GroupMe / Instagram / Linktree / Google Calendar links, meeting location, contact email.
- **Logo**: `public/images/logo.svg` is a stand-in for the club's stamp logo.
