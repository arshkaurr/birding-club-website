import { Link } from 'react-router-dom';
import { footerColumns, links } from '../content/links';
import { site } from '../content/site';
import { Container } from './Section';

const socials = [
  { label: 'Instagram', href: links.instagram },
  { label: 'GroupMe', href: links.groupMe },
  { label: 'Linktree', href: links.linktree },
];

const linkClass = 'text-sm text-white/70 hover:text-white';

export function Footer() {
  return (
    <footer className="bg-footer py-12 text-white">
      <Container className="grid gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/images/logo.svg"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-button bg-surface p-0.5"
            />
            <span>
              <span className="block font-semibold">{site.name}</span>
              <span className="block text-xs text-white/50">{site.location}</span>
            </span>
          </Link>
          <ul className="mt-6 flex gap-4">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className={linkClass}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-16">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-sans text-sm font-semibold">{col.title}</h2>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.internal ? (
                      <Link to={l.href} className={linkClass}>
                        {l.label}
                      </Link>
                    ) : (
                      <a
                        href={l.href}
                        className={linkClass}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>
    </footer>
  );
}
