import type { ReactNode } from 'react';

/**
 * Temporary labeled block for Phase 1 placeholder pages.
 * Delete each one as you build the real section.
 */
export function PlaceholderBlock({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <div className="rounded-card border-2 border-dashed border-slate-light bg-mist/50 p-6">
      <p className="text-eyebrow uppercase text-slate">Placeholder</p>
      <p className="mt-1 font-display text-xl text-ink">{label}</p>
      {children && <div className="mt-2 text-sm text-ink-muted">{children}</div>}
    </div>
  );
}
