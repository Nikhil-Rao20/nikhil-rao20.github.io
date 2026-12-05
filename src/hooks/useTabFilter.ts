import { useEffect } from 'react';

/**
 * Tab filter for the Gallery page: shows the items whose data-category
 * matches the active tab's data-tab, and marks that tab active.
 */
export function useTabFilter(tabSelector: string, itemSelector: string, initial: string) {
  useEffect(() => {
    const select = (category: string) => {
      document.querySelectorAll<HTMLElement>(itemSelector).forEach((item) => item.classList.toggle('show', item.dataset.category === category));
      document.querySelectorAll<HTMLElement>(tabSelector).forEach((tab) => tab.classList.toggle('active', tab.dataset.tab === category));
    };
    select(initial);
    const onClick = (event: MouseEvent) => {
      const tab = (event.target as Element | null)?.closest<HTMLElement>(tabSelector);
      if (tab?.dataset.tab) select(tab.dataset.tab);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [tabSelector, itemSelector, initial]);
}
