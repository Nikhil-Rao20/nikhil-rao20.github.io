# Articles: SEO and AI-search checklist

Apply this whenever an article in `public/articles/*.html` is written, rewritten or touched.
The articles were deliberately left out of the December 2026 SEO pass; this file holds
everything that pass would have done to them, so nothing is lost.

Background reports: `C:\Users\sulak\Desktop\Company CV\website_review\seo\` (01 technical audit,
02 best-practices research, 03 SERP and entity audit). Reference implementation of a fully
optimised static page: `public/cxr-lt/index.html` and the expanded paper pages
(`public/lung-digital-twin/`, `public/ecg-free-echo/`, `public/cips-net/`).

## 1. Head

- [ ] `<title>` 60 characters or fewer, unique, ends with the name, e.g.
      `DRISTI: Autonomous Disaster-Response Drone | Nikhil Rao Sulake`. The build fails over 70.
- [ ] Meta description 120 to 160 characters, answer-style (what it is, method, result), and
      contains "Nikhileswara Rao Sulake".
- [ ] `<link rel="canonical">` absolute https URL of the page itself (keep the `.html` URL).
- [ ] `robots` = `index, follow, max-image-preview:large` (or `noindex, follow` while a page is
      only a placeholder, and remove it from `STATIC_PAGES` in `scripts/prerender.mjs`).
- [ ] Open Graph: `og:type=article`, `og:title` with the name, `og:description`, `og:url`,
      `og:image` = a page-specific figure (absolute URL) with its real `og:image:width/height`
      (check the pixel size), `article:author`, `article:published_time`.
- [ ] Twitter: `summary_large_image`, `twitter:site` = `@s_rao80798` (never `@nikhil_rao20`).
- [ ] Favicon: `/favicon.ico` plus the 48/192 px PNG icons used by `index.html` (no 200 KB icons).
- [ ] `<link rel="describedby" type="text/markdown" href="/llms.txt">` stays.
- [ ] Fonts: use the self-hosted fonts in `public/fonts/` (or at minimum Google Fonts with
      `&display=swap`). Drop jQuery and bootstrap.js if the page does not need them.

## 2. Structured data (one JSON-LD `@graph`)

- [ ] Replace the bare `CreativeWork` with `TechArticle` (or `Article`; papers:
      `["ScholarlyArticle","Article"]`) carrying `headline` (= H1, under 110 chars), `description`,
      `image` (absolute, at least 1200 px wide if possible), `datePublished`, `dateModified`
      (real dates, ISO), `author` = `{"@id":"https://nikhil-rao20.github.io/#person","@type":"Person","name":"Nikhileswara Rao Sulake","alternateName":"Nikhil Rao","url":"https://nikhil-rao20.github.io/"}`
      (plus any co-authors the user approves), `publisher` = the same person, `mainEntityOfPage`
      = page URL, `keywords`, `about` (topic terms), `inLanguage: "en"`,
      `isPartOf: {"@id":"https://nikhil-rao20.github.io/#website"}`.
- [ ] `BreadcrumbList`: Nikhileswara Rao Sulake (`/`) → Projects (`/projects/`) → article.
- [ ] Code or demo? Add `SoftwareSourceCode` with `codeRepository`. Do not add FAQPage, HowTo
      or Dataset markup expecting rich results (Google no longer shows them for this site type).
- [ ] Validate: every JSON-LD block must `JSON.parse`; then Google Rich Results Test after deploy.

## 3. Visible content (what ranks and what AI engines quote)

- [ ] One H1 (the article title). Section titles H2, sub-sections H3, no level skips
      (current skips: sih-drone, multitask-echo, multitask-oct, staws, ai-calc use H2→H4;
      styling can stay identical via classes).
- [ ] Byline under the H1: "Nikhileswara Rao Sulake (Nikhil Rao)" linked to `/`, plus role,
      affiliation, and visible published / updated dates.
- [ ] An answer-first TL;DR of 2 to 3 sentences at the top: task, method, data, headline result,
      written so each sentence is quotable on its own.
- [ ] Concrete facts: numbers, datasets, tables. Use only facts the user confirmed (see the
      facts file `C:\Users\sulak\Desktop\Company CV\website_review\facts_decisions.md`).
- [ ] At least 600 words of real content; no "coming soon" pages left indexable.
- [ ] Footer: "© Nikhileswara Rao Sulake (Nikhil Rao)" with links Home · Research · Experience ·
      Products · Projects.

## 4. Internal links

- [ ] Article navbar includes Products (currently missing on all 12).
- [ ] Each article links to: its related Experience role (`/experience/`), related paper pages or
      other articles, and `/projects/`. Use descriptive anchor text, never "click here" or icons only.
- [ ] Link back to the article from its Experience role (`src/pages/Experience.tsx` `did:` line)
      and keep the Projects card (`src/pages/Projects.tsx`) in step with the title.

## 5. Images and media

- [ ] WebP (quality ~80), at most 2x the displayed size, ideally under 200 KB each.
- [ ] Every `<img>`: descriptive `alt`, explicit `width` and `height`, `loading="lazy"` and
      `decoding="async"` except the first (hero) image.
- [ ] GIFs to muted looping MP4/WebM `<video autoplay muted loop playsinline>`:
      `staws.gif` (2.2 MB), `video2.gif`, `mask2.gif`, the CardioLens GIFs.
- [ ] Known heavy pages: `sih-drone.html` (3.1 MB of images, 14 eager images, load never
      finished in 25 s on mobile), `multitask-echo.html` (CLS 0.129, images without
      width/height), `staws.html`.
- [ ] SIH image `team_taking_special_prize.png`: rename it (the site does not use the
      "Special Prize" wording; agree the new name with the user) and update references.

## 6. Per-article content notes (from earlier decisions)

- Doc2Data: rewrite around the real project (AP Police documents) before indexing.
- Thyroid: same work as the IISER Thiruvananthapuram role (U-Net family + loss comparison);
  write it, then remove the placeholder.
- Titles currently too long (over 60): multitask-oct (68), cardiolens (64), multi-backbone-yolo (69),
  zoya (61), doc2data (64). Descriptions over 160: multitask-echo, multitask-oct, umbra-unet,
  cardiolens, causality.

## 7. After editing

- [ ] Add or keep the page in `STATIC_PAGES` (`scripts/prerender.mjs`) so it enters the sitemap
      with a git-based `lastmod`.
- [ ] Update its entry in `public/llms.txt` (Projects section) to match the article.
- [ ] `npm run build` passes (title length check).
- [ ] Verify locally: raw HTML contains the text, JSON-LD parses, no console errors, no
      horizontal overflow at 412 px, CLS < 0.1, images load.
- [ ] After deploy: the IndexNow step pings the whole sitemap automatically; request indexing for
      changed articles in Google Search Console.
