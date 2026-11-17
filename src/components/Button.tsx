import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cx } from './cx';

export type ButtonVariant =
  /** Red, for the main action ("Join the Club", "Sign up on CampusGroups") */
  | 'primary'
  /** Pale blue with a border ("Learn More", "Explore eBird") */
  | 'secondary'
  /** Red text link with an arrow ("Sign up →") */
  | 'link'
  /** White on red, for the CTA band ("Join us") */
  | 'inverse'
  /** Translucent, for use over photos or the CTA band ("Join mailing list", "View all events") */
  | 'ghost';

type Common = {
  variant?: ButtonVariant;
  size?: 'sm' | 'md';
  className?: string;
  children: ReactNode;
};

type ButtonProps = Common &
  (
    | { to: string; href?: never; onClick?: never; type?: never; disabled?: never }
    | { href: string; to?: never; onClick?: never; type?: never; disabled?: never }
    | {
        to?: never;
        href?: never;
        onClick?: () => void;
        type?: 'button' | 'submit';
        disabled?: boolean;
      }
  );

const base =
  'inline-flex items-center justify-center gap-1.5 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<ButtonVariant, string> = {
  primary: 'rounded-button bg-brand text-white hover:bg-brand-dark',
  secondary: 'rounded-button border border-slate-light bg-mist text-ink hover:bg-mist-dark',
  link: 'text-brand underline-offset-4 hover:underline',
  inverse: 'rounded-button bg-surface text-brand hover:bg-mist',
  ghost: 'rounded-button border border-white/40 bg-white/15 text-white hover:bg-white/25',
};

const sizes = {
  sm: 'text-sm',
  md: 'text-base',
};

const padding = {
  sm: 'px-3.5 py-2',
  md: 'px-5 py-2.5',
};

/**
 * Renders a router <Link> when given `to`, an external <a> when given `href`,
 * and a <button> otherwise.
 */
export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children } = props;
  const classes = cx(
    base,
    variants[variant],
    sizes[size],
    variant !== 'link' && padding[size],
    className,
  );

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }
  if (props.href !== undefined) {
    const external = /^https?:\/\//.test(props.href);
    return (
      <a
        href={props.href}
        className={classes}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
    >
      {children}
    </button>
  );
}
