import { Link } from 'react-router-dom';
import { site } from '../content/site';

/**
 * TODO(Arshdeep): replace /images/logo.svg with the club's stamp logo from the outline.
 */
export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
      <img
        src="/images/logo.svg"
        alt=""
        width={44}
        height={44}
        className="h-11 w-11 rounded-button bg-surface p-0.5"
      />
      <span className={tone === 'light' ? 'text-white' : 'text-ink'}>
        <span className="block text-lg font-semibold leading-tight">{site.shortName}</span>
        <span className="block text-sm leading-tight opacity-80">{site.tagline}</span>
      </span>
    </Link>
  );
}
