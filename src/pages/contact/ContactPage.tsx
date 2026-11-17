// OWNER: TBD (Join Us + Contact)
//
// TODO:
// - [ ] Join the Mailing List!: "How to" copy explaining the signup process, illustration,
//       button to links.mailingList (external)
// - [ ] Contact us: list site.contacts as mailto: links (label + address), plus GroupMe and
//       Instagram from content/links.ts. No contact form: visitors email us directly.

import { PlaceholderBlock, Section, SectionHeader } from '../../components';

export default function ContactPage() {
  return (
    <Section>
      <SectionHeader as="h1" title="Join the Mailing List!" subtitle="How to" />
      <div className="grid gap-6 md:grid-cols-2">
        <PlaceholderBlock label="Mailing list instructions + illustration" />
        <PlaceholderBlock label="Contact us">
          Email addresses from site.contacts as mailto: links.
        </PlaceholderBlock>
      </div>
    </Section>
  );
}
