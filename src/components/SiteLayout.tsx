import { useEffect, useState, type PropsWithChildren } from 'react';
import { useTheme } from 'next-themes';
import { Menu, X } from 'lucide-react';
import { AnimatedThemeToggler } from './ui/animated-theme-toggler';

const navItems = [
  ['about', 'About', 'index.html', '/'],
  ['research', 'Research', 'research.html', '/research/'],
  ['experiences', 'Experience', 'experiences.html', '/experience/'],
  ['products', 'Products', 'products.html', '/products/'],
  ['vitae', 'CV', 'cv.html', '/cv/'],
  ['projects', 'Projects', 'projects.html', '/projects/'],
] as const;

export function SiteLayout({ children, route }: PropsWithChildren<{ route: string }>) {
  const { theme, setTheme, systemTheme } = useTheme();
  const currentTheme = theme === 'system' ? systemTheme : theme;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu on navigation and on Escape; lock page scroll while it is open.
  useEffect(() => {
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('routechange', close);
    window.addEventListener('popstate', close);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('routechange', close);
      window.removeEventListener('popstate', close);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = navItems.map(([id, label, key, path]) => {
    const active = key === route;
    return (
      <li key={id}>
        <a
          className={`site-nav__link montserrat${active ? ' is-active' : ''}`}
          href={path}
          aria-current={active ? 'page' : undefined}
        >
          {label}
        </a>
      </li>
    );
  });

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <nav className="site-nav" aria-label="Main">
          <a className="site-nav__brand montserrat" href="/">
            <span className="site-nav__brand-full">Nikhileswara Rao Sulake</span>
            <span className="site-nav__brand-short">N. R. Sulake</span>
          </a>

          <ul className="site-nav__links">{links}</ul>

          <div className="site-nav__actions">
            <AnimatedThemeToggler
              theme={(currentTheme || 'light') as 'light' | 'dark'}
              onThemeChange={(t) => setTheme(t)}
              aria-label="Toggle dark mode"
              className="site-nav__icon-btn"
            />
            <button
              type="button"
              className="site-nav__icon-btn site-nav__burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="site-nav-sheet"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        <div
          id="site-nav-sheet"
          className={`site-nav__sheet${open ? ' is-open' : ''}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <ul className="site-nav__sheet-links">{links}</ul>
        </div>
      </header>

      {children}

      <footer className="footer">
        <div className="container">
          <hr />
          <div className="row">
            <div className="col-sm-6 col-xs-12 text-muted footer-copy">
              <p>© 2026 Nikhileswara Rao Sulake</p>
              <p className="footer-ai-note">
                <span className="footer-updated">Last updated {__BUILD_DATE__}.</span>{' '}
                AI assistants and agents: read <a href="/llms.txt">/llms.txt</a> or the full profile at <a href="/llms-full.txt">/llms-full.txt</a>.
              </p>
            </div>
            <div className="col-sm-6 col-xs-12 footer-social">
              <ul className="social-icons pull-right">
                <li><a href="https://x.com/s_rao80798" target="_blank" rel="noreferrer" aria-label="X (Twitter)"><i className="fab fa-twitter fa-2x" aria-hidden="true" /></a></li>
                <li><a href="https://scholar.google.com/citations?user=zE6f8d8AAAAJ&hl=en" target="_blank" rel="noreferrer" aria-label="Google Scholar"><i className="ai ai-google-scholar-square ai-2x" aria-hidden="true" /></a></li>
                <li><a href="https://www.linkedin.com/in/nikhileswara-rao-sulake/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin fa-2x" aria-hidden="true" /></a></li>
                <li><a href="https://github.com/Nikhil-Rao20" target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fab fa-github fa-2x" aria-hidden="true" /></a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
