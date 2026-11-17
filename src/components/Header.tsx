import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { joinNav, mainNav } from '../content/links';
import { Button } from './Button';
import { Container } from './Section';
import { Logo } from './Logo';
import { cx } from './cx';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cx('text-white transition-opacity hover:opacity-100', isActive ? 'font-semibold' : 'opacity-85');

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-night">
      <Container className="flex h-20 items-center justify-between">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          {mainNav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
          <Button to={joinNav.to} size="sm">
            {joinNav.label}
          </Button>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-night-soft md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {mainNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={close}
                className={(state) => cx(navLinkClass(state), 'py-2')}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to={joinNav.to}
              onClick={close}
              className="mt-2 rounded-button bg-brand px-4 py-2.5 text-center font-medium text-white"
            >
              {joinNav.label}
            </NavLink>
          </Container>
        </nav>
      )}
    </header>
  );
}
