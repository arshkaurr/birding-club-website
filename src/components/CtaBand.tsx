import { links } from '../content/links';
import { site } from '../content/site';
import { Button } from './Button';
import { Container } from './Section';

/** "Ready to find your first lifer?" band. Rendered by Layout at the bottom of every page. */
export function CtaBand() {
  return (
    <section className="bg-brand py-12 text-white sm:py-16">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl sm:text-4xl">{site.cta.title}</h2>
          <p className="mt-2 max-w-md text-white/80">{site.cta.body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/join" variant="inverse">
            Join us
          </Button>
          <Button href={links.mailingList} variant="ghost">
            Join mailing list
          </Button>
        </div>
      </Container>
    </section>
  );
}
