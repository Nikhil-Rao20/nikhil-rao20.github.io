# nikhil-rao20.github.io

Personal website of Nikhileswara Rao Sulake (Nikhil Rao): research, experience,
products, CV and project write-ups. Live at <https://nikhil-rao20.github.io/>.

## Stack

- React 19 + TypeScript, built with Vite.
- Bootstrap 3, Font Awesome and Academicons from CDNs (linked in `index.html`),
  plus the site's own CSS. Tailwind (via PostCSS) supplies its base layer and a
  few utility classes.
- A small pre-render script (headless Chrome, no extra npm packages) turns every
  app route into static HTML, so search engines and AI crawlers can read the
  pages without running JavaScript.
- Hosted on GitHub Pages, deployed by GitHub Actions.

## Folder structure

```text
index.html               App shell: meta tags, base JSON-LD, CDN stylesheets
src/
  main.tsx               Entry point (theme provider, mounts <App>)
  App.tsx                Routing, client-side link handling, PageShell
  pages/                 One component per app page:
                         Home, Research, Experience, Products, CV, Projects, Gallery
  components/            SiteLayout (navbar + footer), ResearchProfiles,
                         ScrollToTop, AnimatedThemeToggler
  hooks/useTabFilter.ts  Tab filter used by the Gallery page
  lib/routes.ts          Route keys and their URLs (/research/, /cv/, ...)
  lib/seo.ts             Per-page title, description, canonical, social tags, JSON-LD
  styles/app.css         Site-wide styles (imports public/assets/css/main.css)
  styles/cv.css, research.css, pages/*.css
                         Page styles, scoped with :where([data-page="..."])
scripts/prerender.mjs    Pre-renders routes, writes sitemap.xml, 404.html,
                         legacy redirect pages, and checks title lengths
public/                  Copied as-is into the build; every file here is a live URL
  articles/              Project write-ups (static HTML)
  cxr-lt/, cips-net/, ecg-free-echo/, lung-digital-twin/, taru-net/
                         Paper pages (static HTML)
  paper-template/        CSS/JS shared by the paper pages
  css/, js/              CSS/JS shared by the project articles
  assets/                Images, videos and the two CV PDFs
  llms.txt, llms-full.txt, humans.txt, robots.txt
  google0d2fb59891a72fd0.html     Google Search Console verification (keep)
  ee936b15a5c3465763ef19ce8a2a5486.txt   IndexNow key (keep)
.github/workflows/deploy.yml     Build and deploy to GitHub Pages
```

## Where to edit each page

| Page | URL | File |
|---|---|---|
| Home | `/` | `src/pages/Home.tsx` (+ `src/styles/pages/home.css`) |
| Research | `/research/` | `src/pages/Research.tsx` (+ `src/styles/research.css`) |
| Experience | `/experience/` | `src/pages/Experience.tsx` |
| Products | `/products/` | `src/pages/Products.tsx` |
| CV | `/cv/` | `src/pages/CV.tsx` (+ `src/styles/cv.css`); PDFs in `public/assets/` (bump `CV_VERSION` when they change) |
| Projects | `/projects/` | `src/pages/Projects.tsx` (+ `src/styles/pages/projects.css`) |
| Gallery (unlisted, noindex) | `/gallery/` | `src/pages/Gallery.tsx` (+ `src/styles/pages/gallery.css`) |
| Project articles | `/articles/<name>.html` | `public/articles/<name>.html` |
| Paper pages | `/cxr-lt/` etc. | `public/<paper>/index.html` |
| Navbar and footer | all app pages | `src/components/SiteLayout.tsx` |
| Titles, descriptions, structured data | all app pages | `src/lib/seo.ts`, `index.html` |

To add an app page: add a key and URL in `src/lib/routes.ts`, an entry in
`src/lib/seo.ts`, a case in `App.tsx`, and the route in `ROUTES` in
`scripts/prerender.mjs`. To add a static page under `public/`, list it in
`STATIC_PAGES` in `scripts/prerender.mjs` so it is included in the sitemap.

## Run and build

Requires Node.js 22 (the version CI uses) and, for the full build, Chrome or
Edge.

```bash
npm ci              # install exact versions from package-lock.json
npm run dev         # local dev server (Vite)
npm run build       # type check + Vite build + pre-render into dist/
npm run build:fast  # type check + Vite build only (no pre-render)
npm run preview     # serve dist/ locally
```

`npm run build` looks for Chrome/Chromium/Edge in the usual install paths. If
yours is elsewhere, set `CHROME_PATH` to the browser executable.

## How the build works

1. `tsc -b` type-checks the project.
2. `vite build` bundles the app into `dist/` and copies `public/` into it.
3. `node scripts/prerender.mjs`:
   - opens each app route in headless Chrome and saves the finished page as
     `dist/<route>/index.html` (plus `dist/404.html`);
   - writes `dist/sitemap.xml` (app routes, the static paper and article pages,
     and the two CV PDFs), using each page's last git commit date as `lastmod`;
   - writes small redirect pages for the old top-level URLs (`research.html`,
     `cv.html`, ...);
   - fails the build if any page title is longer than 70 characters or if a
     `localhost` URL leaked into the output.

## Deploy

Every push to the `react-stack` branch runs `.github/workflows/deploy.yml`:
`npm ci`, `npm run build`, upload `dist/` to GitHub Pages, then notify IndexNow
about the main URLs. `dist/` is not committed.

## License

Code is MIT licensed; the site content (text, photos, CVs, papers, figures,
logos) is all rights reserved. See [LICENSE](LICENSE).
