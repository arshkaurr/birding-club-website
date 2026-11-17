import { Button, EmptyState, Section } from '../../components';

export default function NotFoundPage() {
  return (
    <Section>
      <h1 className="sr-only">Page not found</h1>
      <EmptyState
        title="This page flew the coop."
        message="We couldn't find the page you were looking for."
        action={<Button to="/">Back to home</Button>}
      />
    </Section>
  );
}
