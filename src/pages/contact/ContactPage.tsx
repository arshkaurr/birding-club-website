// OWNER: TBD (Join Us + Contact) — Formspree form wiring: TBD (Google Sheet / officer guide)
//
// TODO:
// - [ ] Join the Mailing List!: "How to" copy explaining the signup process, illustration,
//       button to links.mailingList (external)
// - [ ] Message Us!: first name, last name, email, message, Submit.
//       POST to import.meta.env.VITE_FORMSPREE_ENDPOINT (fetch with Accept: application/json),
//       show success / error states, disable the button while sending.
//       If the env var is missing, show an EmptyState pointing to the contact email instead.

import { PlaceholderBlock, Section, SectionHeader } from '../../components';

export default function ContactPage() {
  return (
    <Section>
      <SectionHeader as="h1" title="Join the Mailing List!" subtitle="How to" />
      <div className="grid gap-6 md:grid-cols-2">
        <PlaceholderBlock label="Mailing list instructions + illustration" />
        <PlaceholderBlock label="Message Us! form">
          Posts to Formspree (VITE_FORMSPREE_ENDPOINT).
        </PlaceholderBlock>
      </div>
    </Section>
  );
}
