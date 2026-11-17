import { Outlet, ScrollRestoration } from 'react-router-dom';
import { CtaBand, Footer, Header } from '../components';

/** Shared shell for every route: header, page content, CTA band, footer. */
export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-button focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <CtaBand />
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
