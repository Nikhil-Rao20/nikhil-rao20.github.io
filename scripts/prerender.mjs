// Pre-render every app route to static HTML after `vite build`.
//
// Search engines and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, ...) read
// the raw HTML a server returns and mostly do not run JavaScript. This script
// opens each route in headless Chrome, waits for the real content, and writes
// the finished DOM to dist/<route>/index.html. It also writes dist/404.html and
// dist/sitemap.xml. No npm dependencies: it talks to Chrome over the DevTools
// protocol using Node's built-in WebSocket and HTTP server.

import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, rmSync, mkdtempSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join, normalize } from 'node:path';

const DIST = join(process.cwd(), 'dist');
const SITE = 'https://nikhil-rao20.github.io';
const PORT = 4791;
const DEBUG_PORT = 9411;

// Routes pre-rendered to their own index.html (keep in step with src/lib/routes.ts).
const ROUTES = [
  { path: '/', sitemap: true, sources: ['src/pages/Home.tsx'] },
  { path: '/research/', sitemap: true, sources: ['src/pages/Research.tsx'] },
  { path: '/experience/', sitemap: true, sources: ['src/pages/Experience.tsx'] },
  { path: '/cv/', sitemap: true, sources: ['src/pages/CV.tsx', 'public/assets/Nikhileswara_Rao_Sulake_Industry_CV.pdf', 'public/assets/Nikhileswara_Rao_Sulake_Academic_CV.pdf'] },
  { path: '/products/', sitemap: true, sources: ['src/pages/Products.tsx'] },
  { path: '/projects/', sitemap: true, sources: ['src/pages/Projects.tsx'] },
  { path: '/gallery/', sitemap: false }, // private page, marked noindex
];
const NOT_FOUND_PROBE = '/__not-found__/';

// Static pages that already ship as real HTML in /public.
const STATIC_PAGES = [
  '/cxr-lt/',
  '/cips-net/',
  '/ecg-free-echo/',
  '/lung-digital-twin/',
  '/articles/sih-drone.html',
  '/articles/multitask-echo.html',
  '/articles/multitask-oct.html',
  '/articles/umbra-unet.html',
  '/articles/cardiolens.html',
  '/articles/multi-backbone-yolo.html',
  '/articles/zoya.html',
  '/articles/staws.html',
  '/articles/thyroid.html',
  '/articles/doc2data.html',
  '/articles/causality.html',
  '/articles/ai-calc.html',
];
// llms.txt files are for agents, not search results, so they stay out of the sitemap.
const EXTRA_URLS = [
  '/assets/Nikhileswara_Rao_Sulake_Industry_CV.pdf',
  '/assets/Nikhileswara_Rao_Sulake_Academic_CV.pdf',
];

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml',
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ].filter(Boolean);
  const found = candidates.find((file) => existsSync(file));
  if (!found) throw new Error('No Chrome/Chromium found. Set CHROME_PATH.');
  return found;
}

// Serve dist/ like GitHub Pages, but answer every app route with the original
// template so each page is rendered by the app, not by an earlier snapshot.
function startServer(template) {
  const server = createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    let file = normalize(join(DIST, decodeURIComponent(url.pathname)));
    if (!file.startsWith(DIST)) {
      res.writeHead(403).end();
      return;
    }
    if (existsSync(join(file, 'index.html')) && !url.pathname.endsWith('/')) file = join(file, 'index.html');
    const isAsset = extname(file) && existsSync(file);
    if (isAsset) {
      res.writeHead(200, { 'Content-Type': MIME[extname(file).toLowerCase()] ?? 'application/octet-stream' });
      res.end(readFileSync(file));
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME['.html'] });
    res.end(template);
  });
  return new Promise((resolve) => server.listen(PORT, () => resolve(server)));
}

// Start headless Chrome and wait for its DevTools endpoint. CI runners can be
// slow to cold-start Chrome, so wait up to 30 s and retry once; on failure,
// print Chrome's own stderr so the cause shows up in the build log.
async function launchChrome(chromePath) {
  const profile = mkdtempSync(join(tmpdir(), 'prerender-'));
  const chrome = spawn(chromePath, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage', '--no-first-run',
    '--no-default-browser-check', '--hide-scrollbars', `--remote-debugging-port=${DEBUG_PORT}`,
    `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  let stderr = '';
  chrome.stderr.on('data', (chunk) => { stderr = (stderr + chunk).slice(-4000); });
  let exited = false;
  chrome.on('exit', () => { exited = true; });
  chrome.on('error', (err) => { stderr += `\nspawn error: ${err.message}`; exited = true; });

  let version = null;
  for (let attempt = 0; attempt < 150 && !version && !exited; attempt += 1) {
    await sleep(200);
    version = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`).then((r) => r.json()).catch(() => null);
  }
  if (!version) chrome.kill();
  return { chrome, version, stderr };
}

async function connectChrome(chromePath) {
  let { chrome, version, stderr } = await launchChrome(chromePath);
  if (!version) {
    console.warn('Chrome did not start on the first try, retrying once...');
    ({ chrome, version, stderr } = await launchChrome(chromePath));
  }
  if (!version) throw new Error(`Chrome did not start (${chromePath}).\nChrome stderr:\n${stderr || '(empty)'}`);
  const target = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new?about:blank`, { method: 'PUT' }).then((r) => r.json());
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });

  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(JSON.stringify(message.error)));
      else resolve(message.result);
    }
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    id += 1;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });

  const close = () => {
    ws.close();
    chrome.kill();
    try { rmSync(profile, { recursive: true, force: true }); } catch { /* profile in use on Windows */ }
  };
  return { send, evaluate, close };
}

// Cleans the live DOM into a static snapshot and returns it as an HTML string.
const SNAPSHOT = `(() => {
  const html = document.documentElement;
  delete html.dataset.ready;
  html.removeAttribute('style');
  document.querySelectorAll('script[data-page-script]').forEach((node) => node.remove());
  document.querySelectorAll('canvas').forEach((node) => node.removeAttribute('style'));
  const root = document.getElementById('root');
  root.removeAttribute('style');
  return '<!doctype html>\\n' + html.outerHTML;
})()`;

async function renderRoute(chrome, path) {
  await chrome.send('Page.navigate', { url: `http://localhost:${PORT}${path}` });
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    await sleep(250);
    const ready = await chrome.evaluate(`document.documentElement.dataset.ready === 'true' && !!document.querySelector('#root main')`).catch(() => false);
    if (ready) break;
  }
  await sleep(800); // let effects (titles, page styles, structured data) settle
  // Vite adds <link rel="modulepreload"> for shared chunks with absolute URLs on
  // this build server; make them site-relative so the saved page works anywhere.
  const html = await chrome.evaluate(SNAPSHOT);
  return html.split(`http://localhost:${PORT}/`).join('/');
}

function outputFile(path) {
  return path === '/' ? join(DIST, 'index.html') : join(DIST, path, 'index.html');
}

// Last real change of a page, from git history (falls back to today outside git).
function lastModified(files) {
  const dates = files
    .map((file) => {
      try {
        return execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { encoding: 'utf8' }).trim();
      } catch {
        return '';
      }
    })
    .filter(Boolean)
    .sort();
  return dates.at(-1) || new Date().toISOString().slice(0, 10);
}

function publicSource(path) {
  return `public${path.endsWith('/') ? `${path}index.html` : path}`;
}

function buildSitemap() {
  const entries = [
    ...ROUTES.filter((route) => route.sitemap).map((route) => [route.path, lastModified([...route.sources, 'src/lib/seo.ts'])]),
    ...[...STATIC_PAGES, ...EXTRA_URLS].map((path) => [path, lastModified([publicSource(path)])]),
  ];
  const body = entries
    .map(([path, date]) => `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${date}</lastmod>\n  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

async function main() {
  const template = readFileSync(join(DIST, 'index.html'), 'utf8');
  const server = await startServer(template);
  const chrome = await connectChrome(findChrome());
  try {
    for (const route of ROUTES) {
      const html = await renderRoute(chrome, route.path);
      const file = outputFile(route.path);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, html);
      const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/\s+/g, ' ');
      console.log(`prerendered ${route.path.padEnd(16)} ${String(html.length).padStart(7)} bytes, ${text.split(' ').length} words`);
      if (text.split(' ').length < 80) throw new Error(`Route ${route.path} rendered almost no text`);
    }
    writeFileSync(join(DIST, '404.html'), await renderRoute(chrome, NOT_FOUND_PROBE));
    console.log('prerendered 404.html');
  } finally {
    chrome.close();
    server.close();
  }
  writeFileSync(join(DIST, 'sitemap.xml'), buildSitemap());
  console.log('wrote sitemap.xml');
  writeLegacyRedirects();
  checkTitles();
}

// Old URLs from the previous site (research.html, prev_projects.html, ...).
// GitHub Pages cannot send a server redirect, so each gets a tiny page that
// points crawlers at the new URL (canonical + instant refresh) and keeps any
// ?query or #hash for visitors.
const LEGACY_REDIRECTS = {
  'research.html': '/research/',
  'experience.html': '/experience/',
  'experiences.html': '/experience/',
  'cv.html': '/cv/',
  'products.html': '/products/',
  'projects.html': '/projects/',
  'prev_projects.html': '/projects/',
  'gallery.html': '/gallery/',
};

function writeLegacyRedirects() {
  for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
    const url = SITE + to;
    writeFileSync(join(DIST, from), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>Moved to ${url}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.search + location.hash);</script>
</head><body><p>This page has moved to <a href="${to}">${url}</a>.</p></body></html>
`);
  }
  console.log(`wrote ${Object.keys(LEGACY_REDIRECTS).length} legacy redirects`);
}

// Bing and Google truncate titles past ~70 characters; fail the build instead.
function checkTitles() {
  const long = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.html')) {
        const page = readFileSync(path, 'utf8');
        if (page.includes('http://localhost')) long.push(`localhost URL in ${path}`);
        const title = (page.match(/<title>([^<]*)<\/title>/) || [])[1];
        const text = title?.replace(/&amp;/g, '&').trim();
        if (text && text.length > 70 && !text.startsWith('Moved to')) long.push(`${text.length}  ${path}  ${text}`);
      }
    }
  };
  walk(DIST);
  if (long.length) throw new Error(`Titles over 70 characters:\n${long.join('\n')}`);
  console.log('all titles <= 70 characters');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
