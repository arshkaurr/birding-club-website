import { cx } from './cx';

type PhotoPlaceholderProps = {
  /** What photo goes here, e.g. "Group photo from a field trip". Shown on the block and read by screen readers. */
  label: string;
  /** Tailwind aspect-ratio and sizing classes, e.g. "aspect-[4/3] w-full". */
  className?: string;
};

/**
 * Stand-in for a photo the club hasn't provided yet. Swap it for an <img> once the club has a
 * photo it owns or has permission to use (put it in public/images/).
 */
export function PhotoPlaceholder({ label, className }: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={cx(
        'flex flex-col items-center justify-center gap-2 rounded-card border border-slate-light bg-mist-dark p-4 text-center text-slate',
        className,
      )}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="h-8 w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="9" cy="10" r="1.6" />
        <path d="m21 16-5-5-8 8" />
      </svg>
      <span className="text-eyebrow uppercase">Photo</span>
      <span className="max-w-[16rem] text-sm text-ink-muted">{label}</span>
    </div>
  );
}
