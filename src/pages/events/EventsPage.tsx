// OWNER: TBD (Events & Research) — Event Highlights section: TBD (Highlights)
//
// TODO (Events & Research owner):
// - [x] Next upcoming event hero: useNextEvent(), long date + time, location, description,
//       "Sign up on CampusGroups" + "View all events" (scrolls to #upcoming)
// - [x] Upcoming Events: timeline grouped by month (formatMonth) from useUpcomingEvents(),
//       link to the Google Calendar (links.googleCalendar)
// - [x] Research & Citizen Science: copy, three items, resource links
// - [ ] Add a research photo when one is available in public/images/events/
// - [x] EmptyState with site.eventsFallback when there are no events or the sheet fails
//
// Remaining setup before calling the Events & Research page complete:
// 1. Research photo: ask the club for a photo it owns or has permission to use. Optimize it to
//    around 1600px wide and under 300 KB, then add it at
//    public/images/events/research-birding.jpg. Reference it in ResearchSection as
//    "/images/events/research-birding.jpg" and provide meaningful alt text (or alt="" only if
//    the image is purely decorative). Do not reference the path until the image file is present,
//    otherwise the page will show a broken image.
// 2. Google Calendar: ask an officer for the public, view-only calendar URL. In Google Calendar,
//    it can be copied from Settings > Integrate calendar > "Public URL to this calendar".
//    Replace the '#' placeholder for links.googleCalendar in src/content/links.ts with that
//    URL, then confirm the button opens the calendar for a visitor who is not signed in.
//
// TODO (Highlights owner):
// - [x] Event Highlights grid (#highlights): useHighlights() -> <HighlightCard>
// - [ ] Refine <HighlightCard> in components/ via PR if the design needs changes
//
// Open question: should events also come from the club's Google Calendar? For now: the sheet,
// with a link to the calendar.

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
} from '../../components';
import { links } from '../../content/links';
import { site } from '../../content/site';
import { formatLongDate, formatTimeRange } from '../../data/format';
import { groupEventsByMonth } from '../../data/events';
import { useHighlights, useNextEvent, useUpcomingEvents } from '../../data/hooks';

type Resource = {
  title: string;
  description: string;
  href: string;
  icon: 'checklist' | 'book' | 'leaf';
};

function ResourceIcon({ icon }: { icon: Resource['icon'] }) {
  const paths = {
    checklist: (
      <>
        <path d="M8 5h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
        <path d="m9 12 2 2 4-4M9 18h8" />
      </>
    ),
    book: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 0 4 23Z" />
        <path d="M4 5.5v15A2.5 2.5 0 0 1 6.5 18H20M8 7h8" />
      </>
    ),
    leaf: (
      <>
        <path d="M20.5 3.5C11 3.5 5 7 5 13a5 5 0 0 0 5 5c6 0 9.5-6 10.5-14.5Z" />
        <path d="M3 22c3-6 7-9 13-12" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7 text-brand"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      {paths[icon]}
    </svg>
  );
}

function NextEventHero() {
  const { data: event, loading, error } = useNextEvent();
  const eventTime = event ? formatTimeRange(event.startTime, event.endTime) : '';
  const subtitle = loading ? (
    'Loading the next event…'
  ) : error || !event ? (
    site.eventsFallback
  ) : (
    <>
      <span className="block font-medium text-white">
        {formatLongDate(event.date)}
        {eventTime && ` · ${eventTime}`}
        {event.location && ` · ${event.location}`}
      </span>
      <span className="mt-3 block">{event.description}</span>
    </>
  );

  return (
    <PageHero
      title="Events & Research"
      subtitle={subtitle}
      actions={
        <>
          {event && !loading && !error && (
            <Button href={event.signupUrl || links.campusGroups} variant="primary">
              Sign up on CampusGroups
            </Button>
          )}
          <Button href="#upcoming" variant="ghost">
            View all events
          </Button>
        </>
      }
    />
  );
}

function UpcomingEventsSection() {
  const { data: events, loading, error } = useUpcomingEvents();
  const groups = groupEventsByMonth(events);

  return (
    <Section id="upcoming" tone="mist">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          title="Upcoming Events"
          subtitle="Join us in the field, at a workshop, or with the Cornell birding community."
          className="mb-0"
        />
        <Button href={links.googleCalendar} variant="secondary" className="shrink-0">
          View full Google Calendar
        </Button>
      </div>

      <div className="mt-8">
        {loading ? (
          <LoadingState label="Loading upcoming events" count={3} />
        ) : error || events.length === 0 ? (
          <EmptyState message={site.eventsFallback} />
        ) : (
          <div className="space-y-8">
            {groups.map(({ month, events: monthEvents }) => (
              <section key={month} aria-label={month}>
                <h3 className="mb-4 font-display text-2xl text-ink">{month}</h3>
                <ol className="grid gap-4">
                  {monthEvents.map((event) => (
                    <li key={`${event.date}-${event.title}`}>
                      <EventCard event={event} />
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}

function ResearchSection() {
  const resources: Resource[] = [
    {
      title: 'eBird Checklists',
      description: 'Record sightings and contribute observations to a global bird database.',
      href: links.eBird,
      icon: 'checklist',
    },
    {
      title: 'Cornell Lab Resources',
      description: 'Learn more about birds and the science that helps protect them.',
      href: links.cornellLab,
      icon: 'book',
    },
    {
      title: 'Explore Local Biodiversity',
      description: 'Discover the birds and habitats found in our local community.',
      href: links.allAboutBirds,
      icon: 'leaf',
    },
  ];

  return (
    <Section tone="mist" id="research">
      <SectionHeader
        title="Research & Citizen Science"
        subtitle="Anyone can support bird research with curiosity and careful observation."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {resources.map((resource) => (
          <a
            key={resource.title}
            href={resource.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Card className="h-full transition-shadow hover:shadow-card">
              <ResourceIcon icon={resource.icon} />
              <h3 className="mt-4 font-display text-xl text-ink">{resource.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{resource.description}</p>
            </Card>
          </a>
        ))}
      </div>
    </Section>
  );
}

function HighlightsSection() {
  const { data: highlights, loading, error } = useHighlights();

  return (
    <Section id="highlights">
      <SectionHeader title="Event Highlights" subtitle="Past & proposed future events" />
      {loading ? (
        <LoadingState label="Loading highlights" count={3} />
      ) : error || highlights.length === 0 ? (
        <EmptyState message="No highlights available yet. Check back soon!" />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {highlights.map((highlight) => (
            <HighlightCard key={`${highlight.date}-${highlight.title}`} highlight={highlight} />
          ))}
        </div>
      )}
    </Section>
  );
}

export default function EventsPage() {
  return (
    <>
      <NextEventHero />
      <UpcomingEventsSection />
      <ResearchSection />
      <HighlightsSection />
    </>
  );
}
