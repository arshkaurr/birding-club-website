// OWNER: TBD (Meet the Team)
//
// TODO:
// - [x] Hero: "Meet The Team", "Cornell Birding E-board {eboardYear}" (group photo: placeholder for now)
// - [x] Election banner from content/team.ts `election` (hide when show = false),
//       "Learn more about running" -> links.electionInfo
// - [x] E-board grid from content/team.ts: photo, name, position, major (3 columns on desktop)
// - [x] Our Recent Sightings: weekly line chart from useSightings(), "Tracked with eBird".
//       Built as a small SVG, no chart library.
// - [ ] Real e-board names, majors and photos in content/team.ts
//
// Open question: sightings are entered weekly in the sheet for now. Check whether the eBird API
// exposes the club's own checklists before automating.

import {
  Button,
  EmptyState,
  LoadingState,
  PageHero,
  PhotoPlaceholder,
  Section,
} from '../../components';
import { links } from '../../content/links';
import { eboardYear, election, team } from '../../content/team';
import { useSightings } from '../../data/hooks';
import type { Sighting } from '../../data/types';

const MONTHS = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUNE',
  'JULY',
  'AUG',
  'SEPT',
  'OCT',
  'NOV',
  'DEC',
];

/** "SEPT 20 - 26", or "SEPT 27 - OCT 3" when the week crosses a month. */
function weekLabel(weekStart: string): string {
  const [y, m, d] = weekStart.split('-').map(Number);
  const start = new Date(Date.UTC(y, m - 1, d));
  const end = new Date(Date.UTC(y, m - 1, d + 6));
  const startText = `${MONTHS[start.getUTCMonth()]} ${start.getUTCDate()}`;
  const endText =
    end.getUTCMonth() === start.getUTCMonth()
      ? `${end.getUTCDate()}`
      : `${MONTHS[end.getUTCMonth()]} ${end.getUTCDate()}`;
  return `${startText} - ${endText}`;
}

function SightingsChart({ sightings }: { sightings: Sighting[] }) {
  const width = 820;
  const height = 300;
  const pad = { top: 16, right: 48, bottom: 40, left: 56 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const rawMax = Math.max(...sightings.map((s) => s.count), 1);
  const yMax = Math.ceil(rawMax / 2) * 2;
  const yTicks = Array.from({ length: yMax / 2 + 1 }, (_, i) => i * 2);
  const step = sightings.length > 1 ? plotW / (sightings.length - 1) : 0;
  const x = (i: number) => pad.left + (sightings.length > 1 ? i * step : plotW / 2);
  const y = (v: number) => pad.top + plotH - (v / yMax) * plotH;
  const last = sightings.length - 1;
  const path = sightings.map((s, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(s.count)}`).join(' ');

  return (
    <div className="overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="min-w-[640px]"
        role="img"
        aria-label={`Bird species seen per week: ${sightings
          .map((s) => `${weekLabel(s.weekStart)}, ${s.count}`)
          .join('; ')}`}
      >
        {yTicks.map((t) => (
          <g key={t}>
            <line
              x1={pad.left}
              x2={width - pad.right}
              y1={y(t)}
              y2={y(t)}
              className="stroke-line"
            />
            <text x={pad.left - 12} y={y(t) + 4} textAnchor="end" className="fill-ink text-xs">
              {t}
            </text>
          </g>
        ))}
        {sightings.map((s, i) => (
          <g key={s.weekStart}>
            <line
              x1={x(i)}
              x2={x(i)}
              y1={pad.top}
              y2={pad.top + plotH}
              className={i === last ? 'stroke-moss-bright' : 'stroke-line'}
            />
            <text
              x={x(i)}
              y={height - 12}
              textAnchor="middle"
              className={`text-[11px] ${i === last ? 'fill-moss-bright' : 'fill-ink'}`}
            >
              {weekLabel(s.weekStart)}
            </text>
          </g>
        ))}
        <line
          x1={pad.left}
          x2={width - pad.right}
          y1={pad.top + plotH}
          y2={pad.top + plotH}
          className="stroke-ink"
        />
        <line
          x1={pad.left}
          x2={pad.left}
          y1={pad.top}
          y2={pad.top + plotH}
          className="stroke-ink"
        />
        <path d={path} fill="none" strokeWidth="1.5" className="stroke-moss" />
        {sightings.map((s, i) => (
          <circle
            key={s.weekStart}
            cx={x(i)}
            cy={y(s.count)}
            r={7}
            strokeWidth={2.5}
            className={i === last ? 'fill-surface stroke-moss' : 'fill-moss stroke-moss'}
          />
        ))}
      </svg>
    </div>
  );
}

function SightingsSection() {
  const { data: sightings, loading, error } = useSightings();
  const recent = sightings.slice(-8);

  return (
    <Section tone="mist">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-3xl text-slate sm:text-4xl">Our Recent Sightings</h2>
        <p className="text-sm font-semibold text-moss">
          Tracked with <span className="text-ink">eBird</span>
        </p>
      </div>
      {loading ? (
        <LoadingState label="Loading sightings" count={1} />
      ) : error || recent.length === 0 ? (
        <EmptyState message="Sightings will show up here soon." />
      ) : (
        <SightingsChart sightings={recent} />
      )}
    </Section>
  );
}

export default function TeamPage() {
  return (
    <>
      <PageHero
        title="Meet The Team"
        subtitle={`Cornell Birding E-board ${eboardYear}`}
        actions={
          election.show && (
            <div className="flex flex-col items-center gap-3">
              <p className="font-medium text-white">{election.text}</p>
              <Button href={links.electionInfo}>Learn more about running</Button>
            </div>
          )
        }
      />

      <Section>
        <h2 className="sr-only">The team</h2>
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <li key={`${member.position}-${i}`}>
              {member.photo ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-card border border-slate object-cover"
                />
              ) : (
                <PhotoPlaceholder
                  label={`${member.position} headshot`}
                  className="aspect-[16/10] w-full"
                />
              )}
              <p className="mt-4 font-sans text-lg font-semibold text-ink">{member.name}</p>
              <p className="text-sm text-ink-subtle">{member.position}</p>
              <p className="text-sm text-ink">{member.major}</p>
            </li>
          ))}
        </ul>
      </Section>

      <SightingsSection />
    </>
  );
}
