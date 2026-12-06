import { election } from '../../content/team';
import { links } from '../../content/links';
import { Button } from '../../components/Button';
import { Container } from '../..//components/Section';

export default function ElectionBanner() {
  if (!election.show) return null;

  return (
    <section className="bg-brand py-12 text-white sm:py-16">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mt-2 max-w-2x1 text-xl text-white/200">{election.text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
            <Button href={links.electionInfo} variant="inverse">
                Learn more about running
            </Button>
        </div>
      </Container>
    </section>
  );
}