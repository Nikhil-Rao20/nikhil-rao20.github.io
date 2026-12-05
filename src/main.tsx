import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/app.css';

import { ThemeProvider } from 'next-themes';

const root = document.getElementById('root')!;

// Pages are pre-rendered to static HTML at build time (scripts/prerender.mjs),
// so the visitor sees real content immediately. Keep that snapshot on screen
// while React mounts out of sight, then swap once the live page is ready.
if (root.hasChildNodes()) {
  const snapshot = document.createElement('div');
  snapshot.id = 'prerendered';
  while (root.firstChild) snapshot.appendChild(root.firstChild);
  root.before(snapshot);
  root.style.display = 'none';

  let revealed = false;
  const observer = new MutationObserver(() => {
    if (document.documentElement.dataset.ready === 'true') reveal();
  });
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    observer.disconnect();
    const scrollY = window.scrollY;
    snapshot.remove();
    root.style.display = '';
    window.scrollTo(0, scrollY);
  };
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-ready'] });
  // Never leave the snapshot up indefinitely if something fails to load.
  window.setTimeout(reveal, 10000);
}

createRoot(root).render(
  <StrictMode>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
