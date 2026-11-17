import { cx } from './cx';

type StatTileProps = {
  value: number;
  label: string;
  /** The outline shows the first stat in red and the rest in slate blue. */
  accent?: boolean;
  className?: string;
};

export function StatTile({ value, label, accent = false, className }: StatTileProps) {
  return (
    <div className={className}>
      <p
        className={cx(
          'font-display text-4xl font-medium lining-nums tabular-nums sm:text-5xl',
          accent ? 'text-brand' : 'text-slate',
        )}
      >
        {value.toLocaleString('en-US')}
      </p>
      <p className="mt-1 text-sm font-medium text-ink">{label}</p>
    </div>
  );
}
