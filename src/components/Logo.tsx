import { Link } from 'react-router-dom';
import { site } from '../content/site';

/** The club's stamp logo (Redhead duck), tilted slightly as in the outline. */
export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
      <img
        src="/images/logo.webp"
        alt=""
        width={56}
        height={56}
        className="h-14 w-14 -rotate-6 drop-shadow"
      />
      <span className={tone === 'light' ? 'text-white' : 'text-ink'}>
        <span className="block text-lg font-semibold leading-tight">{site.shortName}</span>
        <span className="block text-sm leading-tight opacity-80">{site.tagline}</span>
      </span>
    </Link>
  );
}
