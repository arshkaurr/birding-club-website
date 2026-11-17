// OWNER: TBD (Meet the Team)
//
// TODO:
// - [ ] Hero: "Meet The Team", "Cornell Birding E-board {eboardYear}", group photo
// - [ ] Election banner from content/team.ts `election` (hide when show = false),
//       "Learn more about running" -> links.electionInfo
// - [ ] E-board grid from content/team.ts: photo, name, position, major (3 columns on desktop)
// - [ ] Our Recent Sightings: weekly line chart from useSightings(), "Tracked with eBird".
//       No chart library is installed; build it as a small SVG or propose a dependency in a PR.
//
// Open question: sightings are entered weekly in the sheet for now. Check whether the eBird API
// exposes the club's own checklists before automating.

import { PageHero, PlaceholderBlock, Section } from '../../components';
import { eboardYear } from '../../content/team';

export default function TeamPage() {
  return (
    <>
      <PageHero title="Meet The Team" subtitle={`Cornell Birding E-board ${eboardYear}`} />

      <Section>
        <div className="grid gap-6">
          <PlaceholderBlock label="Election banner">
            From content/team.ts `election`.
          </PlaceholderBlock>
          <PlaceholderBlock label="E-board grid">
            From content/team.ts; photos in public/images/team/.
          </PlaceholderBlock>
        </div>
      </Section>

      <Section tone="mist">
        <PlaceholderBlock label="Our Recent Sightings chart">
          Weekly counts from useSightings().
        </PlaceholderBlock>
      </Section>
    </>
  );
}
