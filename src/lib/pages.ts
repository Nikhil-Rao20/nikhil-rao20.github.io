import { useEffect, useState } from 'react';
import type { MigratedPage } from '../generated/pages';

// The generated page data is ~420 KB, so it loads on demand instead of shipping
// in the main bundle. `import type` above is erased at build time.
let cache: Map<string, MigratedPage> | null = null;
let pending: Promise<Map<string, MigratedPage>> | null = null;

export function loadPages() {
  pending ??= import('../generated/pages').then((module) => {
    cache = module.pageByRoute;
    return cache;
  });
  return pending;
}

export function usePages() {
  const [pages, setPages] = useState(cache);
  useEffect(() => {
    if (pages) return;
    let active = true;
    void loadPages().then((loaded) => {
      if (active) setPages(loaded);
    });
    return () => {
      active = false;
    };
  }, [pages]);
  return pages;
}
