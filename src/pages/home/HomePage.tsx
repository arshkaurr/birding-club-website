// OWNER: Shourya (Home page)
//
// TODO:
// - [x] Hero: title, mission (site.mission), "Join the Club" + "Learn More" buttons, background photo
// - [x] About us: copy + photo + "Learn More" button
// - [x] Three value cards: "Birds bring us together", "Everyone starts somewhere", "Find your flock"
// - [x] Upcoming events & workshops: 3 x <EventCard> from useUpcomingEvents(3), EmptyState if none
// - [x] Our Statistics: 4 x <StatTile> from useStats() (done, as the reference example)
// - [x] Past events: 3 x <HighlightCard> from useHighlights(), "Learn More About Events" -> /events
// - [x] Connect with us: meeting location, emails (site.contacts), Instagram / Linktree / GroupMe buttons
// (The "Ready to find your first lifer?" CtaBand is rendered by Layout. Don't add it here.)

import {
  Button,
  Card,
  EmptyState,
  EventCard,
  HighlightCard,
  LoadingState,
  PageHero,
  Section,
  SectionHeader,
  StatTile,
} from '../../components';
import { links } from '../../content/links';
import { site } from '../../content/site';
import { useHighlights, useStats, useUpcomingEvents } from '../../data/hooks';
import type { HighlightKind } from '../../data/types';

type FallbackPhoto = {
  src: string;
  /** Short place name for the credit line */
  place: string;
  author: string;
  license: string;
  licenseUrl?: string;
  sourceUrl: string;
};

/**
 * Real photos of places the club visits, from Wikimedia Commons (cropped to 4:3).
 * Shown only when a highlight in the sheet has no image_url. A real image always wins.
 * Two of them require attribution, which PastEventsSection renders under the grid.
 */
const fallbackPhotos: Record<HighlightKind, FallbackPhoto> = {
  'Event recap': {
    src: '/images/home/past-event-recap.jpg',
    place: 'Montezuma NWR',
    author: 'Doug Racine/USFWS',
    license: 'public domain',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:October_sunrise_at_Montezuma_National_Wildlife_Refuge.jpg',
  },
  Research: {
    src: '/images/home/past-research.jpg',
    place: 'Sapsucker Woods',
    author: 'Deodandem',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sapsucker_Woods.jpg',
  },
  Tips: {
    src: '/images/home/past-tips.jpg',
    place: 'Beebe Lake',
    author: 'pshutterbug',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Fall_Reflection_in_Beebe_Lake_(Ithaca,_New_York)_(4015202262).jpg',
  },
};

const aboutCopy =
  "Welcome to the Birding Club at Cornell, a student-run club open to students of all skill levels, offering free trips and events throughout the academic year. Join us as we explore and appreciate the birds of Cornell campus, Tompkins County, the Northeast, and beyond. Whether you're a beginner or an experienced birder, an artist or a biker, there's something for you at the club.";

const values = [
  {
    title: 'Birds bring us together',
    body: 'We explore, enjoy, and care for birds and their habitats — on campus, across the region, and beyond.',
  },
  {
    title: 'Everyone starts somewhere',
    body: "New to birding? You're in the right place. No membership fees, no trip fees, and free equipment use make it easy to join in.",
  },
  {
    title: 'Find your flock',
    body: "Meet fellow birders, swap sightings, and make friends. Our mailing list and GroupMe are the best places to hear what's next.",
  },
];

const socials = [
  { label: 'Instagram', href: links.instagram },
  { label: 'Linktree', href: links.linktree },
  { label: 'GroupMe', href: links.groupMe },
];

function AboutSection() {
  return (
    <Section id="about">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <SectionHeader title="About us" className="mb-4" />
          <p className="text-lg leading-relaxed text-ink-muted">{aboutCopy}</p>
          <Button to="/join" variant="secondary" className="mt-8">
            Learn More
          </Button>
        </div>
        <img
          src="/images/home/about.jpg"
          alt="Club members smiling for a group selfie on a snowy birding walk"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-card border border-slate-light object-cover"
        />
      </div>

      <ul className="mt-14 grid gap-8 md:grid-cols-3">
        {values.map((value) => (
          <li key={value.title}>
            <h3 className="text-xl text-ink">{value.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{value.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function UpcomingSection() {
  const { data: events, loading, error } = useUpcomingEvents(3);

  return (
    <Section tone="mist">
      <SectionHeader
        title="Upcoming events & workshops"
        subtitle="Your next birding adventure starts here — beginners are always welcome."
      />
      {loading ? (
        <LoadingState label="Loading events" count={3} />
      ) : error || events.length === 0 ? (
        <EmptyState message={site.eventsFallback} />
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={`${event.date}-${event.title}`}
              event={event}
              note="All skill levels welcome"
            />
          ))}
        </div>
      )}
    </Section>
  );
}

/**
 * Reference example of the data pattern every page uses:
 *   1. call a hook from data/hooks.ts
 *   2. loading -> <LoadingState>, error or empty -> <EmptyState>
 *   3. otherwise render shared components with the data
 */
function StatsSection() {
  const { data: stats, loading, error } = useStats();

  return (
    <Section>
      <Card className="p-6 sm:p-8">
        <SectionHeader
          title="Our Statistics"
          subtitle="A snapshot of the community we're building together."
          className="mb-6"
        />
        {loading ? (
          <LoadingState label="Loading stats" count={4} />
        ) : error || stats.length === 0 ? (
          <EmptyState message="Club stats are coming soon." />
        ) : (
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <StatTile key={stat.key} value={stat.value} label={stat.label} accent={i === 0} />
            ))}
          </div>
        )}
      </Card>
    </Section>
  );
}

function PastEventsSection() {
  const { data: highlights, loading, error } = useHighlights();
  const recent = highlights.slice(0, 3);
  const creditedPhotos = [
    ...new Set(recent.filter((h) => !h.imageUrl).map((h) => fallbackPhotos[h.kind])),
  ];

  return (
    <Section className="pt-0 sm:pt-0">
      <SectionHeader title="Past events" subtitle="A taste of the places we explore together." />
      {loading ? (
        <LoadingState label="Loading past events" count={3} />
      ) : error || recent.length === 0 ? (
        <EmptyState message="Event recaps are coming soon." />
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {recent.map((highlight) => (
            <HighlightCard
              key={`${highlight.date}-${highlight.title}`}
              highlight={{
                ...highlight,
                imageUrl: highlight.imageUrl || fallbackPhotos[highlight.kind].src,
              }}
            />
          ))}
        </div>
      )}
      {!loading && !error && creditedPhotos.length > 0 && (
        <p className="mt-3 text-xs text-ink-muted">
          Photos via Wikimedia Commons:{' '}
          {creditedPhotos.map((photo, i) => (
            <span key={photo.src}>
              {i > 0 && ' · '}
              <a href={photo.sourceUrl} className="hover:underline">
                {photo.place}
              </a>{' '}
              by {photo.author},{' '}
              {photo.licenseUrl ? (
                <a href={photo.licenseUrl} className="hover:underline">
                  {photo.license}
                </a>
              ) : (
                photo.license
              )}
            </span>
          ))}
        </p>
      )}
      <Button to="/events#highlights" variant="secondary" className="mt-8">
        Learn More About Events
      </Button>
    </Section>
  );
}

function ConnectSection() {
  return (
    <Section className="pt-0 sm:pt-0">
      <div className="grid items-center gap-10 border-t border-line pt-section-sm sm:pt-section md:grid-cols-2">
        <img
          src="/images/home/connect.jpg"
          alt="Club members posing in front of a giant duck statue on a field trip"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-card object-cover"
        />
        <div>
          <SectionHeader title="Connect with us!" className="mb-4" />
          <p className="text-ink-muted">
            We typically meet at {site.meetingLocation} for our meetings.
          </p>
          <ul className="mt-3 space-y-1 text-ink-muted">
            {site.contacts.map((contact) => (
              <li key={contact.label}>
                {contact.label}:{' '}
                <a href={`mailto:${contact.email}`} className="text-brand hover:underline">
                  {contact.email}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-ink-muted">You can also add us on social media!</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {socials.map((social) => (
              <Button key={social.label} href={social.href} variant="secondary">
                {social.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default function HomePage() {
  return (
    <>
      <PageHero
        title={site.name}
        subtitle={site.mission}
        image="/images/home/hero.jpg"
        actions={
          <>
            <Button to="/join">Join the Club</Button>
            <Button href="#about" variant="ghost">
              Learn More
            </Button>
          </>
        }
      />
      <AboutSection />
      <UpcomingSection />
      <StatsSection />
      <PastEventsSection />
      <ConnectSection />
    </>
  );
}
