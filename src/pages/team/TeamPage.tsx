// OWNER: TBD (Meet the Team)
//
// TODO:
// - [ ] Hero: "Meet The Team", "Cornell Birding E-board {eboardYear}", group photo
// - [x] Election banner from content/team.ts `election` (hide when show = false),
//       "Learn more about running" -> links.electionInfo
// - [x] E-board grid from content/team.ts: photo, name, position, major (3 columns on desktop)
// - [x] Our Recent Sightings: weekly line chart from useSightings(), "Tracked with eBird".
//       No chart library is installed; build it as a small SVG or propose a dependency in a PR.
//
// Open question: sightings are entered weekly in the sheet for now. Check whether the eBird API
// exposes the club's own checklists before automating.

import { PageHero, Section } from '../../components';
import { eboardYear } from '../../content/team';
import ElectionBanner from './ElectionBanner';
import EboardGrid from './EboardGrid';
import SightingsChart from './SightingsChart';

export default function TeamPage() {
  return (
    <>
      <PageHero title="Meet The Team" subtitle={`Cornell Birding E-board ${eboardYear}`} />

      <ElectionBanner />

      <Section>
        <EboardGrid />
      </Section>

      <Section tone="mist">
        <SightingsChart />
      </Section>
    </>
  );
}