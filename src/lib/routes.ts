// Clean URL routing. Each page has a real path (pre-rendered to static HTML at
// build time) instead of the old hash URLs (#/research.html), which search
// engines and AI crawlers treat as one page.

export type RouteKey =
  | 'index.html'
  | 'research.html'
  | 'experiences.html'
  | 'cv.html'
  | 'projects.html'
  | 'products.html'
  | 'prev_projects.html'
  | 'gallery.html'
  | 'not-found';

export const ROUTE_PATHS: Record<Exclude<RouteKey, 'not-found'>, string> = {
  'index.html': '/',
  'research.html': '/research/',
  'experiences.html': '/experience/',
  'cv.html': '/cv/',
  'products.html': '/products/',
  'projects.html': '/projects/',
  'prev_projects.html': '/prev-projects/',
  'gallery.html': '/gallery/',
};

const PATH_TO_KEY = new Map<string, RouteKey>(
  Object.entries(ROUTE_PATHS).map(([key, path]) => [path, key as RouteKey]),
);

// Old hash routes that were not plain pages map straight to static files.
const LEGACY_STATIC = /^(project_articles_v2\/[\w-]+\.html|(cips-net|cxr-lt|ecg-free-echo|lung-digital-twin|taru-net)\/(index\.html)?)$/;

/** Normalise "/research", "/research.html" and "/research/" to "/research/". */
export function normalisePath(pathname: string) {
  let path = pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  if (!path.endsWith('/')) path += '/';
  if (path === '/experiences/') path = '/experience/';
  if (path === '/prev_projects/') path = '/prev-projects/';
  return path;
}

export function routeFromPath(pathname: string): RouteKey {
  return PATH_TO_KEY.get(normalisePath(pathname)) ?? 'not-found';
}

/**
 * Translate an old hash URL (#/research.html, #/cv.html?type=industry) into
 * its clean equivalent. Returns null when there is no legacy hash.
 */
export function legacyHashTarget(hash: string): string | null {
  if (!hash.startsWith('#/')) return null;
  const [rawPath, query] = decodeURIComponent(hash.slice(2)).split('?');
  const suffix = query ? `?${query}` : '';
  if (!rawPath || rawPath === 'index.html' || rawPath === 'contact.html') return `/${suffix}`;
  if (LEGACY_STATIC.test(rawPath)) return `/${rawPath.replace(/index\.html$/, '')}`;
  const key = (rawPath === 'experience.html' ? 'experiences.html' : rawPath) as RouteKey;
  if (key in ROUTE_PATHS) return `${ROUTE_PATHS[key as keyof typeof ROUTE_PATHS]}${suffix}`;
  return `/${suffix}`;
}

/** SPA navigation without a full page load. */
export function navigate(to: string, { replace = false } = {}) {
  if (replace) window.history.replaceState(null, '', to);
  else window.history.pushState(null, '', to);
  window.dispatchEvent(new Event('routechange'));
}
