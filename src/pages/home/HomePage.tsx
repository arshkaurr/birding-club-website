// OWNER: TBD (Home page)
//
// TODO:
// - [ ] Hero: title, mission (site.mission), "Join the Club" + "Learn More" buttons, background photo
// - [ ] About us: copy + photo + "Learn More" button
// - [ ] Three value cards: "Birds bring us together", "Everyone starts somewhere", "Find your flock"
// - [ ] Upcoming events & workshops: 3 x <EventCard> from useUpcomingEvents(3), EmptyState if none
// - [x] Our Statistics: 4 x <StatTile> from useStats() (done, as the reference example)
// - [ ] Past events: 3 x <HighlightCard> from useHighlights(), "Learn More About Events" -> /events
// - [ ] Connect with us: meeting location, email (content/site.ts), Instagram / Linktree / GroupMe buttons
// (The "Ready to find your first lifer?" CtaBand is rendered by Layout. Don't add it here.)

import {
  Card,
  EmptyState,
  LoadingState,
  PageHero,
  PlaceholderBlock,
  Section,
  SectionHeader,
  StatTile,
} from '../../components';
import { site } from '../../content/site';
import { useStats } from '../../data/hooks';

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

export default function HomePage() {
  return (
    <>
      <PageHero title={site.name} subtitle={site.mission} />

      <Section>
        <div className="grid gap-6">
          <PlaceholderBlock label="About us">
            Copy, photo, and a "Learn More" button.
          </PlaceholderBlock>
          <div className="grid gap-6 md:grid-cols-3">
            <PlaceholderBlock label="Birds bring us together" />
            <PlaceholderBlock label="Everyone starts somewhere" />
            <PlaceholderBlock label="Find your flock" />
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeader
          title="Upcoming events & workshops"
          subtitle="Your next birding adventure starts here — beginners are always welcome."
        />
        <PlaceholderBlock label="3 x EventCard">From useUpcomingEvents(3).</PlaceholderBlock>
      </Section>

      <StatsSection />

      <Section>
        <SectionHeader title="Past events" subtitle="A taste of the places we explore together." />
        <PlaceholderBlock label="3 x HighlightCard">
          From useHighlights(), plus a "Learn More About Events" button to /events.
        </PlaceholderBlock>
      </Section>

      <Section>
        <PlaceholderBlock label="Connect with us!">
          Meeting location, contact email, and Instagram / Linktree / GroupMe buttons.
        </PlaceholderBlock>
      </Section>
    </>
  );
}
