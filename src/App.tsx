import { useEffect, useState, useRef } from 'react';
import { usePageHead, usePageInteractions, usePageScripts } from './components/PageRenderer';
import type { MigratedPage as MigratedPageData } from './generated/pages';
import { usePages } from './lib/pages';
import { SiteLayout } from './components/SiteLayout';
import { ScrollToTop } from './components/ScrollToTop';
import { legacyHashTarget, navigate, routeFromPath, ROUTE_PATHS, type RouteKey } from './lib/routes';
import { useSeo } from './lib/seo';

import { lazy, Suspense } from 'react';
const Loader = ({ className }: { className?: string }) => <div className={`page-loading ${className ?? ''}`} role="status" aria-label="Loading" />;

const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const Research = lazy(() => import('./pages/Research').then(m => ({ default: m.Research })));
const Experiences = lazy(() => import('./pages/Experiences').then(m => ({ default: m.Experiences })));
const Projects = lazy(() => import('./pages/Projects').then(m => ({ default: m.Projects })));
const PrevProjects = lazy(() => import('./pages/PrevProjects').then(m => ({ default: m.PrevProjects })));
const Gallery = lazy(() => import('./pages/Gallery').then(m => ({ default: m.Gallery })));
const CV = lazy(() => import('./pages/CV').then(m => ({ default: m.CV })));
const Products = lazy(() => import('./pages/Products').then(m => ({ default: m.Products })));

function readRoute(): RouteKey {
  return routeFromPath(window.location.pathname);
}

// Old links (#/research.html, #/cv.html?type=industry) move to the clean URL
// before the first render, so links already shared keep working.
function redirectLegacyHash() {
  const target = legacyHashTarget(window.location.hash);
  if (!target) return;
  const isStaticFile = /^\/(project_articles_v2|cips-net|cxr-lt|ecg-free-echo|lung-digital-twin|taru-net)\//.test(target);
  if (isStaticFile) {
    window.location.replace(target);
    return;
  }
  window.history.replaceState(null, '', target);
}
redirectLegacyHash();

const SPA_PATHS = new Set<string>(Object.values(ROUTE_PATHS));

// Same-origin links to app pages navigate client-side; everything else (PDFs,
// static paper pages, external links) loads normally.
function useLinkInterception() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.('a');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return;
      const url = new URL(href, window.location.origin);
      if (!SPA_PATHS.has(url.pathname)) return;
      event.preventDefault();
      if (url.pathname + url.search !== window.location.pathname + window.location.search) {
        navigate(url.pathname + url.search + url.hash);
        window.scrollTo(0, 0);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}

// Tells the pre-render script (and the page itself) that real content is on screen.
function ContentReady() {
  useEffect(() => {
    document.documentElement.dataset.ready = 'true';
  }, []);
  return null;
}

function StandalonePageWrapper({ route, children }: { route: string; children: React.ReactNode }) {
  return (
    <SiteLayout route={route}>
      <main>
        <div className="page-content">
          <Suspense fallback={<Loader className="h-[60vh] w-full" />}>{children}<ContentReady /></Suspense>
        </div>
      </main>
      <ScrollToTop />
    </SiteLayout>
  );
}

function MigratedPageWrapper({ route, children }: { route: string; children: React.ReactNode }) {
  const pages = usePages();
  if (!pages) {
    return <SiteLayout route={route}><main><Loader className="h-[60vh] w-full" /></main></SiteLayout>;
  }
  return <MigratedPage page={pages.get(route)!}>{children}</MigratedPage>;
}

function MigratedPage({ page, children }: { page: MigratedPageData; children: React.ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  usePageHead(page);
  usePageInteractions(container, page.route);
  usePageScripts(page, container);

  const content = <div ref={container} className="page-content"><Suspense fallback={<Loader className="h-[60vh] w-full" />}>{children}<ContentReady /></Suspense></div>;
  if (!page.portfolioChrome) return <main>{content}</main>;
  return <SiteLayout route={page.route}><main>{content}</main><ScrollToTop /></SiteLayout>;
}

function NotFound() {
  return (
    <SiteLayout route="not-found">
      <main>
        <div id="main-container" className="container">
          <h1>Page not found</h1>
          <p>
            This page does not exist. Try the <a href="/">home page</a>, <a href="/research/">research</a> or{' '}
            <a href="/cv/">CV</a>.
          </p>
          <ContentReady />
        </div>
      </main>
    </SiteLayout>
  );
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  useLinkInterception();
  useSeo(route);

  useEffect(() => {
    const updateRoute = () => setRoute(readRoute());
    window.addEventListener('popstate', updateRoute);
    window.addEventListener('routechange', updateRoute);
    return () => {
      window.removeEventListener('popstate', updateRoute);
      window.removeEventListener('routechange', updateRoute);
    };
  }, []);

  switch (route) {
    case 'index.html': return <MigratedPageWrapper route={route}><Home /></MigratedPageWrapper>;
    case 'research.html': return <MigratedPageWrapper route={route}><Research /></MigratedPageWrapper>;
    case 'experiences.html': return <MigratedPageWrapper route={route}><Experiences /></MigratedPageWrapper>;
    case 'projects.html': return <MigratedPageWrapper route={route}><Projects /></MigratedPageWrapper>;
    case 'prev_projects.html': return <MigratedPageWrapper route={route}><PrevProjects /></MigratedPageWrapper>;
    case 'gallery.html': return <MigratedPageWrapper route={route}><Gallery /></MigratedPageWrapper>;
    case 'cv.html': return <StandalonePageWrapper route={route}><CV /></StandalonePageWrapper>;
    case 'products.html': return <StandalonePageWrapper route={route}><Products /></StandalonePageWrapper>;
    default: return <NotFound />;
  }
}
