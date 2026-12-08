// OWNER: Karen Wu (Join Us + Contact)

import { Button, Section, SectionHeader } from '../../components';
import { links } from '../../content/links';
import { site } from '../../content/site';

export default function ContactPage() {
  return (
    <>
      <Section className="font-body">
        <SectionHeader
          as="h1"
          title="Join the Mailing List!"
          className="[&_h1]:font-kiwi"
        />
        <div className="grid items-center gap-8 rounded-card border border-line bg-mist/50 p-5 shadow-card sm:grid-cols-2 sm:p-8">
          <img
            src="/images/mailing-list-pigeon.png"
            alt="Watercolor illustration of a pigeon carrying an airmail letter."
            width={772}
            height={768}
            className="mx-auto w-full max-w-sm"
          />
          <div className="flex flex-col items-start">
            <h2 className="font-display text-2xl text-ink">Stay in the loop</h2>
            <p className="mt-3 text-ink-muted">
              Sign up to get club announcements, meeting reminders, and upcoming birding trips
              delivered straight to your inbox. Open the signup form with the button below and
              submit your email address to join.
            </p>
            <Button href={links.mailingList} className="mt-6">
              Sign up for the mailing list
            </Button>
          </div>
        </div>
      </Section>

      <Section tone="mist" className="font-body">
        <SectionHeader
          title="Contact us"
          subtitle="Have a question? Email us directly or connect with the club."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {site.contacts.map((contact) => (
            <a
              key={contact.label}
              href={`mailto:${contact.email}`}
              className="rounded-card border border-line bg-surface p-5 shadow-card transition-colors hover:border-slate-light"
            >
              <span className="block text-sm text-ink-muted">{contact.label}</span>
              <span className="mt-1 block font-medium text-brand underline underline-offset-4">
                {contact.email}
              </span>
            </a>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3" aria-label="Connect with us">
          <Button href={links.groupMe} variant="secondary">
            Join us on GroupMe
          </Button>
          <Button href={links.instagram} variant="secondary">
            Follow us on Instagram
          </Button>
        </div>
      </Section>
    </>
  );
}
