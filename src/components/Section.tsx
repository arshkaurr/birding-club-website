import type { ReactNode } from 'react';
import { cx } from './cx';

/** Centred, max-width content column with the standard side gutter. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cx('mx-auto w-full max-w-content px-gutter sm:px-6', className)}>
      {children}
    </div>
  );
}

type SectionProps = {
  id?: string;
  /** `mist` gives the pale blue band used for "Upcoming events" and "Research". */
  tone?: 'default' | 'mist';
  className?: string;
  children: ReactNode;
};

/** A full-width page section with standard vertical spacing. */
export function Section({ id, tone = 'default', className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cx(
        'scroll-mt-20 py-section-sm sm:py-section',
        tone === 'mist' && 'bg-mist',
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

type SectionHeaderProps = {
  title: string;
  subtitle?: ReactNode;
  /** Small uppercase label above the title ("WHAT TO EXPECT") */
  eyebrow?: string;
  align?: 'left' | 'center';
  /** Heading level. Pages have one h1 (the hero); sections default to h2. */
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
};

export function SectionHeader({
  title,
  subtitle,
  eyebrow,
  align = 'left',
  as: Heading = 'h2',
  className,
}: SectionHeaderProps) {
  return (
    <header className={cx('mb-8', align === 'center' && 'text-center', className)}>
      {eyebrow && <p className="mb-2 text-eyebrow uppercase text-slate">{eyebrow}</p>}
      <Heading className="text-3xl text-ink sm:text-4xl">{title}</Heading>
      {subtitle && (
        <p className={cx('mt-2 max-w-2xl text-ink-muted', align === 'center' && 'mx-auto')}>
          {subtitle}
        </p>
      )}
    </header>
  );
}
