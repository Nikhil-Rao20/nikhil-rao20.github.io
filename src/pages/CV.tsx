import '../styles/cv.css';
import { useCallback, useEffect, useRef, useState } from 'react';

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
const VARIANT_KEYS = Object.keys(CV_VARIANTS) as CvVariant[];
const cvUrl = (key: CvVariant) => `/assets/${CV_VARIANTS[key].file}?v=${CV_VERSION}`;
const STORAGE_KEY = 'cv-preference';
const NARROW_QUERY = '(max-width: 700px)';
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
function writeTypeParam(key: CvVariant) {
  const query = new URLSearchParams(window.location.search);
  query.set('type', key);
  window.history.replaceState(window.history.state, '', `${window.location.pathname}?${query.toString()}${window.location.hash}`);
}

function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia?.(NARROW_QUERY).matches ?? false);
  useEffect(() => {
    const media = window.matchMedia?.(NARROW_QUERY);
    if (!media) return;
    const update = () => setNarrow(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return narrow;
}

function DownloadIcon() {
  return (
    <svg className="cv-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11 3h2v9.2l3.3-3.3 1.4 1.4L12 16l-5.7-5.7 1.4-1.4 3.3 3.3zM4 18h16v2H4z" />
    </svg>
  );
}

export function CV() {
  // `current` is the CV open in the viewer; `marked` is the remembered card
  // ("Last viewed"). Both start from ?type= or the saved choice. A first visit
  // with neither starts with null: cards only, no viewer.
  const [current, setCurrent] = useState<CvVariant | null>(readInitial);
  const [marked, setMarked] = useState<CvVariant | null>(current);
  const narrow = useNarrow();
  const viewerRef = useRef<HTMLElement>(null);
  const scrollPending = useRef(false);

  // Remember the open CV and keep ?type= in step with it (also on load, as the demo does).
  useEffect(() => {
    if (!current) return;
    save(current);
    writeTypeParam(current);
  }, [current]);

  const view = useCallback((key: CvVariant) => {
    scrollPending.current = true;
    setMarked(key);
    setCurrent(key);
  }, []);

  // Scroll after the viewer has rendered, so a first click can scroll to it.
  useEffect(() => {
    if (!scrollPending.current || !current) return;
    scrollPending.current = false;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    viewerRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });

  // Downloading also counts as a choice: remember it, but leave the viewer alone.
  const remember = useCallback((key: CvVariant) => {
    save(key);
    setMarked(key);
  }, []);

  const variant = current ? CV_VARIANTS[current] : null;
  const url = current ? cvUrl(current) : '';

  return (
    <>
      <div className="spacer-div-3 hidden-xs"></div>

      <div id="main-container" className="container cv-page">
        <h1>Curriculum Vitae of Nikhileswara Rao Sulake (Nikhil Rao)</h1>
        <p className="cv-lede">
          Industry CV for engineering roles; Academic CV for PhD and research positions. Both updated December 2026.
        </p>

        <div className="cv-doors" role="group" aria-label="Choose a CV version">
          {VARIANT_KEYS.map((key) => {
            const item = CV_VARIANTS[key];
            const isCurrent = key === marked;
            const headingId = `cv-door-${key}`;
            return (
              <article
                key={key}
                className={`cv-door${isCurrent ? ' is-current' : ''}`}
                aria-labelledby={headingId}
                // A click anywhere on the card acts like its View button. The View
                // button stays the accessible control; links and buttons inside keep
                // their own behaviour, and selecting text does not open the viewer.
                onClick={(event) => {
                  if ((event.target as Element).closest('a, button')) return;
                  if (window.getSelection()?.toString()) return;
                  view(key);
                }}
              >
                <div className="cv-door__top">
                  <h2 id={headingId} className="cv-door__title">{item.label}</h2>
                  <span className="cv-tag" aria-hidden={!isCurrent}>Last viewed</span>
                </div>
                <p className="cv-door__audience">{item.audience}</p>
                <p className="cv-door__summary">{item.summary}</p>
                <div className="cv-door__actions">
                  <button
                    type="button"
                    className="cv-btn cv-btn--primary"
                    aria-pressed={isCurrent}
                    aria-controls="cv-viewer"
                    onClick={() => view(key)}
                  >
                    View
                  </button>
                  <a
                    className="cv-btn"
                    href={cvUrl(key)}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Open ${item.label} PDF in a new tab`}
                  >
                    PDF <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="cv-btn"
                    href={cvUrl(key)}
                    download={item.file}
                    aria-label={`Download ${item.label} PDF`}
                    onClick={() => remember(key)}
                  >
                    <DownloadIcon />
                    Download
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <section
          ref={viewerRef}
          id="cv-viewer"
          className="cv-viewer"
          aria-label="CV viewer"
          hidden={!current}
        >
          {current && variant && (
            narrow ? (
              // Phones: an inline PDF is unreadable at 390px, so lead with the PDF itself.
              <div className="cv-viewer__mobile">
                <p className="cv-viewer__mobile-name">
                  <strong>{variant.label}</strong>
                  <br />
                  <span className="cv-meta">PDF, opens in your phone's viewer</span>
                </p>
                <a
                  className="cv-btn cv-btn--primary cv-btn--lg"
                  href={url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Open ${variant.label} PDF in a new tab`}
                >
                  Open PDF <span aria-hidden="true">↗</span>
                </a>
                <a className="cv-btn cv-btn--lg" href={url} download={variant.file}>
                  Download PDF
                </a>
              </div>
            ) : (
              <>
                <div className="cv-viewer__bar">
                  <p className="cv-viewer__name">
                    <span className="cv-meta">Reading</span> <strong>{variant.label}</strong>
                  </p>
                  <div className="cv-viewer__actions">
                    <a
                      className="cv-btn"
                      href={url}
                      target="_blank"
                      rel="noopener"
                      aria-label={`Open ${variant.label} PDF in a new tab`}
                    >
                      Open in new tab <span aria-hidden="true">↗</span>
                    </a>
                    <a className="cv-btn" href={url} download={variant.file}>
                      <DownloadIcon />
                      Download PDF
                    </a>
                  </div>
                </div>
                <div className="cv-viewer__frame">
                  <iframe key={current} src={`${url}#view=FitH`} title={`${variant.label} (PDF)`} />
                </div>
              </>
            )
          )}
        </section>

        {!current && (
          <p className="cv-hint">
            Choose <strong>View</strong> on either CV to read it here.
          </p>
        )}
      </div>
    </>
  );
}
