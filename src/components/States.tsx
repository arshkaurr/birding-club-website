import type { ReactNode } from 'react';
import { cx } from './cx';

type EmptyStateProps = {
  title?: string;
  message: ReactNode;
  action?: ReactNode;
  className?: string;
};

/** Shown when a list is empty or the sheet couldn't be loaded. */
export function EmptyState({ title, message, action, className }: EmptyStateProps) {
  return (
    <div
      className={cx(
        'rounded-card border border-dashed border-slate-light bg-mist px-6 py-10 text-center',
        className,
      )}
    >
      {title && <p className="font-display text-xl text-ink">{title}</p>}
      <p className={cx('text-ink-muted', title && 'mt-1')}>{message}</p>
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}

type LoadingStateProps = {
  label?: string;
  /** Number of skeleton blocks to show. */
  count?: number;
  className?: string;
};

/** Skeleton placeholders while sheet data loads. */
export function LoadingState({ label = 'Loading…', count = 3, className }: LoadingStateProps) {
  return (
    <div role="status" aria-live="polite" className={className}>
      <span className="sr-only">{label}</span>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }, (_, i) => (
          <div key={i} aria-hidden className="h-36 animate-pulse rounded-card bg-mist" />
        ))}
      </div>
    </div>
  );
}
