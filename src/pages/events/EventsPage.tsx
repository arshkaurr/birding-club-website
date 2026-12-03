// OWNER: TBD (Events & Research) — Event Highlights section: TBD (Highlights)
//
// TODO (Events & Research owner):
// - [ ] Next upcoming event hero: useNextEvent(), long date + time, location, description,
//       "Sign up on CampusGroups" + "View all events" (scrolls to #upcoming)
// - [ ] Upcoming Events: timeline grouped by month (formatMonth) from useUpcomingEvents(),
//       link to the Google Calendar (links.googleCalendar)
// - [ ] Research & Citizen Science: copy, three items (eBird Checklists, Cornell Lab Resources,
//       Explore Local Biodiversity), photo
// - [ ] EmptyState with site.eventsFallback when there are no events or the sheet fails
//
// TODO (Highlights owner):
// - [ ] Event Highlights grid (#highlights): useHighlights() -> <HighlightCard>
// - [ ] Refine <HighlightCard> in components/ via PR if the design needs changes
//
// Open question: should events also come from the club's Google Calendar? For now: the sheet,
// with a link to the calendar.

import { PageHero, PlaceholderBlock, Section, SectionHeader, HighlightCard } from '../../components';
import { useHighlights } from '../../data/hooks';


export default function EventsPage() {
  const { data: highlights, loading, error } = useHighlights();
  return (
    <>
      <PageHero title="Events & Research" subtitle="Next upcoming event goes here." />

      <Section id="upcoming">
        <SectionHeader
          title="Upcoming Events"
          subtitle="Click to view full Google Calendar of events"
        />
        <PlaceholderBlock label="Upcoming events timeline">
          Grouped by month, from useUpcomingEvents().
        </PlaceholderBlock>
      </Section>

      <Section tone="mist" id="research">
        <SectionHeader
          title="Research & Citizen Science"
          subtitle="Anyone can support bird research with passion and careful observation."
        />
        <PlaceholderBlock label="eBird Checklists · Cornell Lab Resources · Explore Local Biodiversity" />
      </Section>

     <Section id="highlights">
  <SectionHeader
    title="Event Highlights"
    subtitle="Past & proposed future events"
  />

  {loading ? (
    <p className="text-ink-muted">Loading highlights...</p>
  ) : error ? (
    <p className="text-ink-muted">
      Unable to load highlights. Please try again later.
    </p>
  ) : highlights.length === 0 ? (
    <p className="text-ink-muted">
      No highlights available yet. Check back soon!
    </p>
  ) : (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {highlights.map((highlight) => (
        <HighlightCard
          key={`${highlight.date}-${highlight.title}`}
          highlight={highlight}
        />
      ))}
    </div>
  )}
</Section>
    </>
  );
}
