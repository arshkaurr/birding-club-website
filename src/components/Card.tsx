import type { ReactNode } from 'react';
import { cx } from './cx';

type CardProps = {
  className?: string;
  /** Set false for cards that start with a full-bleed image. */
  padded?: boolean;
  as?: 'div' | 'article' | 'li';
  children: ReactNode;
};

export function Card({ className, padded = true, as: Tag = 'div', children }: CardProps) {
  return (
    <Tag
      className={cx(
        'flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card',
        padded && 'p-5',
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Small uppercase label with a red square, used on event and highlight cards. */
export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-1.5 text-eyebrow uppercase text-slate">
      <span aria-hidden className="inline-block h-1.5 w-1.5 bg-brand" />
      {children}
    </p>
  );
}
