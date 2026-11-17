import type { ReactNode } from 'react';
import { Container } from './Section';

type PageHeroProps = {
  title: string;
  subtitle?: ReactNode;
  /** Optional background photo. Without one, the hero uses the dark header colour. */
  image?: string;
  actions?: ReactNode;
};

/** Full-width dark hero with the page's h1. Every page in the outline opens with one. */
export function PageHero({ title, subtitle, image, actions }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-night py-20 text-center text-white sm:py-28">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-night/60" />
        </>
      )}
      <Container>
        <h1 className="text-4xl sm:text-6xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-white/85">{subtitle}</p>}
        {actions && <div className="mt-8 flex flex-wrap justify-center gap-3">{actions}</div>}
      </Container>
    </section>
  );
}
