import { useCallback, useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ChevronLeft, ChevronRight, Download, ExternalLink, ZoomIn, ZoomOut } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

// Bump CV_VERSION whenever either PDF changes, so browsers and the GitHub Pages
// CDN fetch the new file instead of a cached copy.
const CV_VERSION = '2026-12-04c';
const CV_VARIANTS = {
  industry: {
    label: 'Industry CV',
    file: 'Nikhileswara_Rao_Sulake_Industry_CV.pdf',
    title: 'Industry',
    audience: 'Recruiters and hiring teams',
    summary: 'The products I have built, the engineering behind them and the impact they have had.',
  },
  academic: {
    label: 'Academic CV',
    file: 'Nikhileswara_Rao_Sulake_Academic_CV.pdf',
    title: 'Academic',
    audience: 'Faculty and admissions committees',
    summary: 'My research experience, publications and awards, with full author lists.',
  },
} as const;
type CvVariant = keyof typeof CV_VARIANTS;
const cvUrl = (key: CvVariant) => `/assets/${CV_VARIANTS[key].file}?v=${CV_VERSION}`;
const STORAGE_KEY = 'cv-preference';
const isVariant = (value: unknown): value is CvVariant => value === 'industry' || value === 'academic';

function readSaved(): CvVariant | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isVariant(saved) ? saved : null;
  } catch {
    return null;
  }
}
function save(key: CvVariant) {
  try {
    window.localStorage.setItem(STORAGE_KEY, key);
  } catch {
    // Private mode or blocked storage: the choice just won't be remembered.
  }
}
// A direct link (/cv/?type=industry) wins over the saved choice.
function readInitial(): CvVariant | null {
  const type = new URLSearchParams(window.location.search).get('type');
  if (isVariant(type)) return type;
  return readSaved();
}
const GUTTER = 32;
const ZOOM_STEPS = [0.75, 1, 1.25, 1.5, 2] as const;

// Toolbar controls are plain buttons rather than ParticleButton, which renders
// an anchor. Tailwind preflight is off, so every button style is explicit.
const controlClass =
  'inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#d7dde5] ' +
  'bg-white text-[#20364c] transition-colors hover:border-[#1585cf] hover:text-[#1585cf] ' +
  'disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#d7dde5] ' +
  'disabled:hover:text-[#20364c] dark:border-[#1f2937] dark:bg-[#0f172a] dark:text-[#e5e7eb] ' +
  'dark:hover:border-[#1585cf] dark:hover:text-[#1585cf] dark:disabled:hover:border-[#1f2937] ' +
  'dark:disabled:hover:text-[#e5e7eb]';

export function CV() {
  const [chosen, setChosen] = useState<CvVariant | null>(readInitial);
  const [picking, setPicking] = useState<CvVariant | null>(null);
  const variant: CvVariant = chosen ?? 'industry';
  const CV_URL = cvUrl(variant);
  const setVariant = useCallback((key: CvVariant) => {
    save(key);
    setChosen(key);
  }, []);
  // Play the exit animation, then reveal the chosen CV.
  const choose = useCallback((key: CvVariant) => {
    setPicking(key);
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      setVariant(key);
      setPicking(null);
    }, reduce ? 0 : 420);
  }, [setVariant]);
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomIndex, setZoomIndex] = useState(1);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [viewportWidth, setViewportWidth] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const tasksRef = useRef<RenderTask[]>([]);

  const zoom = ZOOM_STEPS[zoomIndex];

  useEffect(() => {
    if (!chosen) return;
    let cancelled = false;
    // Switching variants starts from a clean viewer.
    setStatus('loading');
    setDoc(null);
    setNumPages(0);
    setCurrentPage(1);
    // pdf.js 6 has no PDFDocumentProxy.destroy(); tearing down the loading task
    // disposes the document and its worker, so cleanup below covers both paths.
    const loadingTask = pdfjsLib.getDocument({ url: CV_URL });
    loadingTask.promise.then(
      (loaded) => {
        if (cancelled) return;
        setDoc(loaded);
        setNumPages(loaded.numPages);
        setStatus('ready');
      },
      () => {
        if (!cancelled) setStatus('error');
      },
    );
    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [CV_URL, chosen]);

  // The fit-to-width scale is derived from the scroller, so the pages track the
  // container on resize instead of being pinned to a fixed scale.
  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    setViewportWidth(element.clientWidth);
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) setViewportWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [status]);

  useEffect(() => {
    if (!doc || viewportWidth === 0) return;
    let cancelled = false;

    const renderAll = async () => {
      for (let pageNumber = 1; pageNumber <= doc.numPages; pageNumber += 1) {
        if (cancelled) return;
        const page = await doc.getPage(pageNumber);
        if (cancelled) return;
        const canvas = canvasRefs.current[pageNumber - 1];
        if (!canvas) continue;

        // Render at device-pixel resolution and scale back down via CSS, so the
        // text stays sharp on high-DPI screens.
        const ratio = window.devicePixelRatio || 1;
        const unscaled = page.getViewport({ scale: 1 });
        const gutter = viewportWidth < 640 ? GUTTER / 2 : GUTTER;
        const fitScale = (viewportWidth - gutter) / unscaled.width;
        const viewport = page.getViewport({ scale: fitScale * zoom * ratio });

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(viewport.width / ratio)}px`;
        canvas.style.height = `${Math.floor(viewport.height / ratio)}px`;

        const task = page.render({ canvas, viewport });
        tasksRef.current.push(task);
        try {
          await task.promise;
        } catch {
          // A cancelled render rejects; the effect cleanup owns that case.
          return;
        }
      }
    };
    void renderAll();

    return () => {
      cancelled = true;
      tasksRef.current.forEach((task) => task.cancel());
      tasksRef.current = [];
    };
  }, [doc, viewportWidth, zoom]);

  // Keep the page counter in step with scrolling.
  useEffect(() => {
    const root = scrollRef.current;
    if (!root || numPages === 0) return;
    // Pages start at zero height and grow as pdf.js draws them, which
    // IntersectionObserver does not report reliably. Measure directly instead:
    // the current page is the one taking up the most of the viewer.
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = root.getBoundingClientRect();
        let bestIndex = -1;
        let bestHeight = 0;
        pageRefs.current.slice(0, numPages).forEach((element, index) => {
          if (!element) return;
          const rect = element.getBoundingClientRect();
          const height = Math.min(rect.bottom, box.bottom) - Math.max(rect.top, box.top);
          if (height > bestHeight) {
            bestHeight = height;
            bestIndex = index;
          }
        });
        if (bestIndex >= 0) setCurrentPage(bestIndex + 1);
      });
    };
    root.addEventListener('scroll', update, { passive: true });
    const resize = new ResizeObserver(update);
    pageRefs.current.slice(0, numPages).forEach((element) => element && resize.observe(element));
    update();
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener('scroll', update);
      resize.disconnect();
    };
  }, [numPages]);

  const goToPage = useCallback((pageNumber: number) => {
    const target = pageRefs.current[pageNumber - 1];
    const root = scrollRef.current;
    if (!target || !root) return;
    root.scrollTo({ top: target.offsetTop - root.offsetTop - 12, behavior: 'smooth' });
    setCurrentPage(pageNumber);
  }, []);

  return (
    <>
      <div className="spacer-div-3 hidden-xs hidden-xs"></div>

      <div id="main-container" className="container">
        <div className="row">
          <div className="col-sm-12">
            <h1>Curriculum Vitae of Nikhileswara Rao Sulake</h1>
            <p>
              Two versions of my CV are below. Choose one, then read it here,{' '}
              <a href={CV_URL} download={CV_VARIANTS[variant].file}>download the PDF</a> or{' '}
              <a href={CV_URL} target="_blank" rel="noopener">open it in a new tab</a>.
            </p>
            <p className="cv-direct-links">
              Direct PDFs:{' '}
              <a href={cvUrl('industry')} target="_blank" rel="noopener">Industry CV (products and engineering)</a>
              {' · '}
              <a href={cvUrl('academic')} target="_blank" rel="noopener">Academic CV (research and publications)</a>
            </p>

            <div
              role="tablist"
              aria-label="CV version"
              className="push-down-3 flex w-full rounded-lg border sm:inline-flex sm:w-auto border-[#d7dde5] bg-[#f3f4f6] p-1 dark:border-[#1f2937] dark:bg-[#111827]"
            >
              {(Object.keys(CV_VARIANTS) as CvVariant[]).map((key) => {
                const active = key === variant;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setVariant(key)}
                    className={
                      'montserrat flex-1 cursor-pointer rounded-md border-0 px-5 py-2.5 text-center text-sm font-semibold transition-colors sm:flex-none ' +
                      (active
                        ? 'bg-[#1585cf] text-white shadow-sm'
                        : 'bg-transparent text-[#20364c] hover:text-[#1585cf] dark:text-[#e5e7eb]')
                    }
                  >
                    {CV_VARIANTS[key].label}
                  </button>
                );
              })}
            </div>

            {/* Phones: reading a full page at 390px is hard, so lead with the PDF itself. */}
            <div className="mt-3 flex gap-2 sm:hidden">
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener"
                className="montserrat inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#1585cf] text-sm font-semibold !text-white !no-underline hover:!text-white focus:!text-white"
              >
                <ExternalLink className="h-4 w-4" />
                Open PDF
              </a>
              <a
                href={CV_URL}
                download={CV_VARIANTS[variant].file}
                className="montserrat inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-[#1585cf] bg-transparent text-sm font-semibold !text-[#1585cf] !no-underline hover:!text-[#1585cf]"
              >
                <Download className="h-4 w-4" />
                Download
              </a>
            </div>

            <div className="push-down-4 overflow-hidden rounded-lg border border-[#d7dde5] dark:border-[#1f2937]">
              <div className="flex items-center gap-2 border-b border-[#d7dde5] bg-[#f3f4f6] px-2 py-2 sm:gap-3 sm:px-3 dark:border-[#1f2937] dark:bg-[#111827]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className={controlClass}
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={status !== 'ready' || currentPage <= 1}
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="montserrat min-w-[72px] text-center sm:min-w-[92px] text-sm text-[#20364c] dark:text-[#e5e7eb]">
                    {status === 'ready' ? `Page ${currentPage} / ${numPages}` : 'Page — / —'}
                  </span>
                  <button
                    type="button"
                    className={controlClass}
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={status !== 'ready' || currentPage >= numPages}
                    aria-label="Next page"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    className={controlClass}
                    onClick={() => setZoomIndex((index) => Math.max(0, index - 1))}
                    disabled={status !== 'ready' || zoomIndex === 0}
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="montserrat min-w-[52px] text-center text-sm text-[#20364c] dark:text-[#e5e7eb]">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    className={controlClass}
                    onClick={() => setZoomIndex((index) => Math.min(ZOOM_STEPS.length - 1, index + 1))}
                    disabled={status !== 'ready' || zoomIndex === ZOOM_STEPS.length - 1}
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <a
                    href={CV_URL}
                    download={CV_VARIANTS[variant].file}
                    className="montserrat inline-flex h-9 items-center gap-2 rounded-md bg-[#1585cf] px-3 text-sm !text-white max-sm:!hidden transition-opacity hover:!text-white hover:opacity-90 focus:!text-white !no-underline"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </a>
                </div>
              </div>

              <div
                ref={scrollRef}
                className="relative max-h-[75vh] overflow-auto bg-[#e9edf2] px-2 py-3 sm:max-h-[80vh] sm:px-4 sm:py-4 dark:bg-[#0b1220]"
              >
                {status === 'loading' && (
                  <p className="montserrat py-16 text-center text-sm text-[#20364c] dark:text-[#e5e7eb]">
                    Loading CV…
                  </p>
                )}

                {status === 'error' && (
                  <p className="montserrat py-16 text-center text-sm text-[#20364c] dark:text-[#e5e7eb]">
                    The CV could not be displayed here.{' '}
                    <a href={CV_URL} target="_blank" rel="noopener">Open the PDF directly</a>.
                  </p>
                )}

                {status === 'ready' &&
                  Array.from({ length: numPages }, (_, index) => (
                    <div
                      key={index}
                      ref={(element) => {
                        pageRefs.current[index] = element;
                      }}
                      className="mx-auto mb-4 w-fit bg-white shadow-md last:mb-0"
                    >
                      <canvas
                        ref={(element) => {
                          canvasRefs.current[index] = element;
                        }}
                        className="block"
                      />
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {!chosen && (
        <div className={`cv-chooser${picking ? ' is-leaving' : ''}`}>
          <div className="cv-chooser__panel" role="dialog" aria-modal="true" aria-labelledby="cv-chooser-title">
            <h2 id="cv-chooser-title" className="cv-chooser__title montserrat">Which CV would you like to see?</h2>
            <p className="cv-chooser__lead">Both versions are always available, and you can switch between them at any time.</p>
            <div className="cv-chooser__options">
              {(Object.keys(CV_VARIANTS) as CvVariant[]).map((key, index) => (
                <button
                  key={key}
                  type="button"
                  autoFocus={index === 0}
                  className={`cv-chooser__card${picking === key ? ' is-picked' : ''}`}
                  onClick={() => choose(key)}
                  disabled={picking !== null}
                >
                  <span className="cv-chooser__card-title montserrat">{CV_VARIANTS[key].title}</span>
                  <span className="cv-chooser__card-audience">{CV_VARIANTS[key].audience}</span>
                  <span className="cv-chooser__card-summary">{CV_VARIANTS[key].summary}</span>
                  <span className="cv-chooser__card-cta montserrat">View {CV_VARIANTS[key].label} →</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
