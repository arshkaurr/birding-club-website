// OWNER: Karen Wu (Join Us + Contact)
//
// TODO:
// - [x] Hero: "Join Cornell Birding Club", "Sign Up on CampusGroups" + "Join GroupMe" buttons, photo
// - [x] How to Join: 3 numbered step cards (CampusGroups, GroupMe & mailing list, RSVP -> /events)
// - [x] What to expect: "Your first trip, demystified", what to bring / binoculars / respectful birding
// - [x] Tools & resources: Merlin, eBird, All About Birds (links from content/links.ts)
// - [X] FAQ: two-column list from content/faq.ts

import type { ReactNode } from 'react';
import { Button, Card, PageHero, PlaceholderBlock, Section, SectionHeader } from '../../components';
import { links } from '../../content/links';
import { faq } from '../../content/faq';


const steps: { title: string; body: string; actions: ReactNode }[] = [
  {
    title: 'Sign up on CampusGroups',
    body: 'Find Birding Club at Cornell on CampusGroups. Sign in with your Cornell account and follow the current membership instructions.',
    actions: <Button href={links.campusGroups}>Join on CampusGroups →</Button>,
  },
  {
    title: 'Join the GroupMe & mailing list',
    body: 'Join the GroupMe and mailing list for trip announcements, bird sightings, and club updates.',
    actions: (
      <>
        <Button href={links.groupMe}>Join GroupMe →</Button>
        <Button href={links.mailingList} variant="secondary">
          Join mailing list →
        </Button>
      </>
    ),
  },
  {
    title: 'RSVP for your first outing',
    body: 'Choose an event on CampusGroups and follow its RSVP instructions. Check the meeting point, equipment, and access details before you go.',
    actions: (
      <Button to="/events" variant="secondary">
        View upcoming events →
      </Button>
    ),
  },
];

const tools = [
  { name: 'Merlin Bird ID', description: 'identify by photo, sound, or description' },
  { name: 'eBird', description: 'log sightings and explore local hotspots' },
  { name: 'All About Birds', description: 'free field guide with sounds' },
];

export default function JoinPage() {
  return (
    <>
      <PageHero
        title="Join Cornell Birding Club"
        image="/images/join-hero.jpeg"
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
        <ol className="grid gap-6 lg:grid-cols-3">
          {steps.map((step, i) => (
            <Card as="li" key={step.title} padded={false} className="p-7">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand font-semibold text-white"
                >
                  {i + 1}
                </span>
                <h3 className="font-sans text-lg font-bold text-ink">{step.title}</h3>
              </div>
              <p className="mt-4 leading-relaxed text-ink-muted">{step.body}</p>
              <div className="mt-5 flex flex-col items-start gap-4">{step.actions}</div>
            </Card>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid items-center gap-6 md:grid-cols-2">
          <img
            src="/images/join-what-to-expect.jpg"
            alt="Club members watching birds on the water from a rock jetty"
            loading="lazy"
            className="aspect-[3/2] w-full rounded-card border-2 border-slate object-cover"
          />
          <div>
            <SectionHeader
              eyebrow="What to expect"
              title="Your first trip, demystified"
              subtitle="Don't worry if you're new, our field trips are led by experienced members who love sharing what they know. You'll be welcomed at any skill level, and no question is too basic."
              className="mb-4"
            />
            <ul className="space-y-3 text-sm text-ink">
              <li className="flex gap-2">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                <p>
                  <strong>What to bring:</strong> Comfortable walking shoes, layers for weather,
                  water, and a phone with Merlin Bird ID installed (free from Cornell Lab).
                </p>
              </li>
              <li className="flex gap-2">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                <p className="font-semibold">
                  Binoculars: Ask the organisers what equipment is recommended and whether any
                  borrowing options are available.
                </p>
              </li>
              <li className="flex gap-2">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                <p className="font-semibold">
                  Respectful birding: Keep voices low, stay on designated paths, and avoid
                  disturbing birds or nests.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="Tools & resources"
              title="Learn with Cornell Lab tools"
              subtitle="Explore bird identification and citizen-science resources from the Cornell Lab of Ornithology, including Merlin Bird ID, eBird, and All About Birds."
              className="mb-5"
            />
            <ul className="space-y-3 text-sm text-ink">
              {tools.map((tool) => (
                <li key={tool.name} className="flex items-center gap-3">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  <p>
                    <strong>{tool.name}</strong> — {tool.description}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={links.eBird} variant="secondary" size="sm">
                Explore eBird →
              </Button>
              <Button href={links.allAboutBirds} variant="secondary" size="sm">
                All About Birds →
              </Button>
            </div>
          </div>
          <img
            src="/images/join-tools.jpg"
            alt="Two gulls at the water’s edge, one calling with its beak open"
            loading="lazy"
            className="aspect-[3/2] w-full rounded-card border-2 border-slate object-cover"
          />
        </div>
      </Section>

<Section>
        <SectionHeader
          title="Frequently asked questions"
          subtitle="Have a question that isn't covered here? Reach out via the GroupMe or mailing list — we're happy to help."
        />
        <div className="grid gap-x-16 gap-y-8 md:grid-cols-2">
          {[0, 1].map((column) => (
            <dl
              key={column}
              className={`space-y-10 border-line pt-1 ${column === 0 ? 'border-t' : 'md:border-t'}`}
            >
              {faq
                .filter((_, i) => i % 2 === column)
                .map((item) => (
                  <div key={item.question}>
                    <dt className="text-lg font-bold text-ink">{item.question}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-ink-muted">{item.answer}</dd>
                  </div>
                ))}
            </dl>
          ))}
        </div>
      </Section>
    </>
  );
}
