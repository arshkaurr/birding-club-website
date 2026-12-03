// OWNER: Karen Wu (Join Us + Contact)
//
// TODO:
// - [ ] Hero: "Join Cornell Birding Club", "Sign Up on CampusGroups" + "Join GroupMe" buttons, photo
// - [ ] How to Join: 3 numbered step cards (CampusGroups, GroupMe & mailing list, RSVP -> /events)
// - [ ] What to expect: "Your first trip, demystified", what to bring / binoculars / respectful birding
// - [ ] Tools & resources: Merlin, eBird, All About Birds (links from content/links.ts)
// - [ ] FAQ: two-column list from content/faq.ts

import { Button, PageHero, PlaceholderBlock, Section, SectionHeader } from '../../components';
import { links } from '../../content/links';

export default function JoinPage() {
  return (
    <>
      <PageHero
        title="Join Cornell Birding Club"
        subtitle="Open to all Cornell students, faculty, and staff — no experience required. Just curiosity and a love of the outdoors."
        actions={
          <>
            <Button href={links.campusGroups}>Sign Up on CampusGroups</Button>
            <Button href={links.groupMe} variant="ghost">
              Join GroupMe
            </Button>
          </>
        }
      />

      <Section>
        <SectionHeader
          title="How to Join"
          subtitle="Follow these steps to find the club, stay connected, and prepare for your first outing."
        />
        <PlaceholderBlock label="3 numbered step cards" />
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <PlaceholderBlock label="What to expect" />
          <PlaceholderBlock label="Tools & resources" />
        </div>
      </Section>

      <Section>
        <SectionHeader title="Frequently asked questions" />
        <PlaceholderBlock label="FAQ">From content/faq.ts.</PlaceholderBlock>
      </Section>
    </>
  );
}
