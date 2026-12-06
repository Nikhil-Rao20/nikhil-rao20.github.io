// Products built by Nikhileswara Rao Sulake: Fidena (his company), Vaidyx and the
// NHA document-forgery detector (both at TANUH). Facts mirror the industry CV and
// Fidena's own product documentation; keep wording conservative ("tamper-evident",
// "de-identified", no clinical-validation claims).
//
// Layout ("proof strip"): numbered product index, then one card per product with an
// eyebrow (number + role), brand lockup with the call-to-action centred beside it,
// tagline, organisation line, lede, a ruled four-column strip of facts, and the story.
// Fidena, his own company, gets a tinted masthead.

import type { ReactNode } from 'react';

const IMG = '/assets/img/products/';

type Fact = { label: string; value: ReactNode };
type Cta = { label: string; href: string; ghost?: boolean };
type Feature = { title: string; text: string };
type Section =
  | { kind: 'text'; heading: string; text: string }
  | { kind: 'features'; heading: string; items: Feature[] }
  | { kind: 'callout'; heading: string; text: string };

type Product = {
  id: string;
  accent: 'fidena' | 'vaidyx' | 'forgery';
  name: string;
  no: string;
  role: string;
  tile: string;
  tileAlt: string;
  tileFull?: boolean;
  wordmark?: { light: string; dark?: string; className: string; width: number; height: number };
  tagline: string;
  org: string;
  tanuh?: boolean;
  ctas: Cta[];
  lede: string;
  facts: Fact[];
  sections: Section[];
};

const PRODUCTS: Product[] = [
  {
    id: 'fidena',
    accent: 'fidena',
    name: 'Fidena',
    no: '01',
    role: 'Founder',
    tile: IMG + 'fidena-icon.png',
    tileAlt: 'Fidena logo: black shield with a teal accent forming a stylized letter F',
    wordmark: { light: IMG + 'fidena-wordmark.png', dark: IMG + 'fidena-wordmark-dark.png', className: 'product-brand__wordmark--fidena', width: 512, height: 57 },
    tagline: 'The trusted data layer for medical imaging',
    org: 'Fidena Imaging Private Limited · Oct 2026 – Present',
    ctas: [{ label: 'Visit fidena.in', href: 'https://www.fidena.in/' }],
    lede:
      "Fidena is an on-premise, PACS-connected annotation and dataset platform that turns a hospital's imaging archive into traceable, audit-ready training data for medical AI, without patient images ever leaving the hospital. I founded the company and built the product end to end, from the desktop application and backend to licensing and the website.",
    facts: [
      { label: 'Company', value: 'Fidena Imaging Private Limited (India)' },
      { label: 'My role', value: 'Founder; product, engineering and business' },
      { label: 'Built for', value: 'Medical-AI companies, hospital radiology departments and research groups' },
      { label: 'Status', value: <><strong>Version 1 complete;</strong> ultrasound pilot completed with strongly positive feedback</> },
    ],
    sections: [
      {
        kind: 'text',
        heading: 'The problem it solves',
        text: "Teams building medical AI need large, well-labelled imaging datasets whose origin they can prove. Cloud annotation tools require uploading patient scans to someone else's servers, which many hospitals cannot do, while desktop viewers such as 3D Slicer and ITK-SNAP are powerful but are not built for team annotation workflows. Fidena runs entirely inside the hospital's own network and records who drew every label, when, and from which scan.",
      },
      {
        kind: 'features',
        heading: 'What it does',
        items: [
          { title: 'PACS-native data access', text: 'pulls studies straight from the hospital PACS over DICOMweb or classic DIMSE, with no manual export.' },
          { title: 'Clinical-grade viewing and annotation', text: 'native DICOM viewer with 2D, multi-planar and 3D views; measurement, shape and brush-mask tools; slice interpolation to label 3D volumes quickly.' },
          { title: 'Data quality at scale', text: 'bulk allocation of thousands of cases, multi-reader review, adjudication when two annotators disagree beyond a Dice threshold, and image-level quality grading with consensus.' },
          { title: 'Research-ready datasets', text: 'longitudinal subject linking that keeps one patient out of both sides of a train/test split, and exports to DICOM-SEG, DICOM-SR, NIfTI, NRRD and COCO with spatial alignment preserved.' },
          { title: 'Privacy by design', text: 'de-identification decided at export, including redaction of patient details burned into the pixels, with a coverage report of what was found and covered.' },
        ],
      },
      {
        kind: 'callout',
        heading: 'The trust layer',
        text: 'Every consequential action is written to an append-only, hash-chained activity ledger, so any later change is detectable (tamper-evident). The chain head can be witnessed by an external service, and every export carries an Ed25519 signature and a provenance report, so a dataset can answer "where did this label come from" when a regulator or a buyer asks.',
      },
      {
        kind: 'text',
        heading: 'How it is built',
        text: 'A native Windows desktop application (Tauri) with a React and TypeScript interface on Cornerstone3D, a local FastAPI service and SQLite storage. It runs fully offline on the modest machines hospitals already have, and supports on-premise team work through a host machine and thin clients on the hospital network. Licensing comes in Free, Pro, Institution and Enterprise tiers.',
      },
    ],
  },
  {
    id: 'vaidyx',
    accent: 'vaidyx',
    name: 'Vaidyx',
    no: '02',
    role: 'Tech Lead',
    tile: IMG + 'vaidyx-icon.svg',
    tileAlt: 'Vaidyx app icon: overlapping V and X strokes in a navy-to-teal gradient',
    wordmark: { light: IMG + 'vaidyx-wordmark.svg', className: 'product-brand__wordmark--vaidyx', width: 300, height: 91 },
    tagline: 'Multi-agent AI for hospital tumour boards',
    org: 'TANUH AI Centre of Excellence, IISc Bangalore · Nov 2026 – Present',
    tanuh: true,
    ctas: [{ label: 'Visit vaidyx.tanuh.ai', href: 'https://vaidyx.tanuh.ai/' }],
    lede:
      "Vaidyx supports the full tumour board workflow, before, during and after the meeting. Its core job is the patient case file: it turns a patient's digital and handwritten reports into a chronological, source-cited summary, so doctors can check every statement against the original record.",
    facts: [
      { label: 'Organisation', value: 'TANUH AI Centre of Excellence, IISc Bangalore' },
      { label: 'My role', value: 'Tech lead; partner collaborations and rollout with clinicians' },
      { label: 'Recognition', value: <><strong>Top 3 of 1,400+ teams,</strong> Health-a-thon 2026 (Cancer Care), Koita Foundation and KCDH, IIT Bombay</> },
      { label: 'Adoption', value: <><strong>About 12 hospitals</strong> lined up for pilots</> },
    ],
    sections: [
      {
        kind: 'features',
        heading: 'What it does',
        items: [
          { title: 'Case-file summaries', text: 'a chronological summary with every date and finding in order, built with clinically validated models and the best OCR model from our own benchmarking.' },
          { title: 'Live meeting platform', text: "doctors follow the coordinator's presentation in real time and can each open PACS images and lab reports on their own during the discussion." },
          { title: 'After the meeting', text: 'writes the tumour board summary with each decision and its reasoning, and generates the follow-up action items.' },
          { title: 'Deployment', text: 'runs fully on-premise on a Dell GB10 at the hospital, or on our H200 GPUs when hosted.' },
        ],
      },
      {
        kind: 'text',
        heading: 'Regulatory path',
        text: "I own the medical-device (Software as a Medical Device) path, from TANUH Scientific Board review to the planned CDSCO MD-13 and MD-22 filings, and tailor the system to each hospital's workflow.",
      },
    ],
  },
  {
    id: 'forgery-detection',
    accent: 'forgery',
    name: 'NHA Document Forgery Detection',
    no: '03',
    role: 'Lead Developer',
    tile: IMG + 'forgery-glyph.png',
    tileAlt: 'NHA Document Forgery Detection icon: green magnifying glass with a plus sign',
    tileFull: true,
    tagline: 'CPU-only forgery detection for health-insurance claims',
    org: 'TANUH · May 2026 – Present',
    tanuh: true,
    ctas: [
      { label: 'Try the detector', href: 'https://dpi.tanuh.ai/ForgeryDetection' },
      { label: 'Read the docs', href: 'https://dpi.tanuh.ai/docs/forgery.html', ghost: true },
    ],
    lede:
      "A purely mathematical, CPU-only detector for forged health-insurance claim documents such as bills, reports and licences. It flags suspicious documents and highlights the forged region on each page. I designed and built it in two weeks, and it won 2nd Place (National) at the AB PM-JAY Auto-Adjudication Hackathon by the National Health Authority (NHA).",
    facts: [
      { label: 'Scale', value: <>Being deployed on NHA's claims system to screen <strong>7-8 lakh documents a day</strong></> },
      { label: 'Impact', value: <>Estimated fraud savings of <strong>up to INR 600 crore</strong> (NHA estimate)</> },
      { label: 'Accuracy', value: <>Matched NHA ground truth on all 10 claims of a private cohort; <strong>about 94% document-level accuracy</strong></> },
      { label: 'Speed', value: <><strong>0.22 s per page</strong> on one CPU thread, no GPU (441 pages in 96 s)</> },
    ],
    sections: [
      {
        kind: 'text',
        heading: 'How it was evaluated',
        text: "On an NHA private cohort of 10 claims (94 documents, 441 pages), the detector matched NHA's own ground truth on every claim, sending a claim to review when half or more of its documents are flagged. Because it needs no GPU, it can run on existing government infrastructure at very low cost.",
      },
    ],
  },
];

// Below-the-fold images load lazily and decode off the main thread.
const LAZY = { loading: 'lazy', decoding: 'async' } as const;

function Tile({ product, small = false, lazy = false }: { product: Product; small?: boolean; lazy?: boolean }) {
  return (
    <span className={`product-tile${small ? ' product-tile--sm' : ''}${product.tileFull ? ' product-tile--full' : ''}`} aria-hidden="true">
      <img src={product.tile} alt={product.tileAlt} width="56" height="56" {...(lazy ? LAZY : {})} />
    </span>
  );
}

// Brand lockup: logo tile + wordmark. The h2 keeps the plain product name as text for
// search engines and screen readers. Images carry alt text for crawlers but stay
// aria-hidden so screen readers do not read the name twice.
function Brand({ product, lazy = false }: { product: Product; lazy?: boolean }) {
  const { wordmark } = product;
  const load = lazy ? LAZY : {};
  return (
    <div className="product-brand">
      <Tile product={product} lazy={lazy} />
      <h2 className={wordmark ? 'product-brand__name product-brand__name--logo' : 'product-brand__name'}>
        {wordmark ? (
          <>
            <span className="sr-only">{product.name}</span>
            <img className={`product-brand__wordmark ${wordmark.className}${wordmark.dark ? ' only-light' : ''}`} src={wordmark.light} width={wordmark.width} height={wordmark.height} {...load} alt={`${product.name} wordmark`} aria-hidden="true" />
            {wordmark.dark && (
              <img className={`product-brand__wordmark ${wordmark.className} only-dark`} src={wordmark.dark} width={wordmark.width} height={wordmark.height} {...load} alt={`${product.name} wordmark`} aria-hidden="true" />
            )}
          </>
        ) : (
          product.name
        )}
      </h2>
    </div>
  );
}

function BuiltAtTanuh() {
  return (
    <a className="product-org" href="https://www.tanuh.ai/" target="_blank" rel="noopener">
      <img src={IMG + 'tanuh-mark.png'} alt="TANUH logo" aria-hidden="true" width="18" height="17" {...LAZY} />
      <span>Built at <strong>TANUH</strong>, IISc Bangalore</span>
    </a>
  );
}

function Story({ sections }: { sections: Section[] }) {
  return (
    <div className="product__story">
      {sections.map((s) => {
        if (s.kind === 'features') {
          return (
            <div key={s.heading}>
              <h3>{s.heading}</h3>
              <ul className="product-feats">
                {s.items.map((f) => (
                  <li key={f.title}>
                    <strong>
                      {f.title}
                      <span className="product-feats__colon">:</span>
                    </strong>{' '}
                    {f.text}
                  </li>
                ))}
              </ul>
            </div>
          );
        }
        if (s.kind === 'callout') {
          return (
            <div key={s.heading} className="product-callout">
              <h3>{s.heading}</h3>
              <p>{s.text}</p>
            </div>
          );
        }
        return (
          <div key={s.heading}>
            <h3>{s.heading}</h3>
            <p>{s.text}</p>
          </div>
        );
      })}
    </div>
  );
}

function ProductCard({ product, lazy = false }: { product: Product; lazy?: boolean }) {
  return (
    <section id={product.id} className={`product product--${product.accent}`}>
      <div className="product__mast">
        <p className="product__eyebrow">
          <span>{product.no}</span>
          {product.role}
        </p>
        <div className="product__head">
          <Brand product={product} lazy={lazy} />
          <div className="product__ctas">
            {product.ctas.map((c) => (
              <a key={c.href} className={`product__cta${c.ghost ? ' product__cta--ghost' : ''}`} href={c.href} target="_blank" rel="noopener">
                {c.label}
              </a>
            ))}
          </div>
        </div>
        <p className="product__tagline">{product.tagline}</p>
        <p className="product__meta">
          <span>{product.org}</span>
          {product.tanuh && <BuiltAtTanuh />}
        </p>
        <p className="product__lede">{product.lede}</p>
      </div>

      <dl className="product-facts">
        {product.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      <Story sections={product.sections} />
    </section>
  );
}

export function Products() {
  return (
    <>
    <div className="spacer-div-3 hidden-xs"></div>
    <div id="main-container" className="container products-page">
      <h1>Products</h1>
      <p className="products-lead">
        I'm Nikhil Rao (Nikhileswara Rao Sulake), and I build AI products that are used in real clinical and public-health settings. Below are the three I lead:
        Fidena, my own company; Vaidyx, a multi-agent system for hospital tumour boards; and a document-forgery
        detector being deployed by India's National Health Authority.
      </p>

      <div role="navigation" aria-label="Products on this page">
        <ul className="products-index">
          {PRODUCTS.map((p) => (
            <li key={p.id}>
              <a className={`product--${p.accent}`} href={`#${p.id}`}>
                <Tile product={p} small />
                <b>{p.name}</b>
                <span>
                  <em>{p.no}</em>
                  {p.role}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {PRODUCTS.map((p, i) => (
        // The first card is on screen at load; the others load as they scroll in.
        <ProductCard key={p.id} product={p} lazy={i > 0} />
      ))}

      <p className="products-more">
        More of my work: <a href="/research/">publications</a>, <a href="/projects/">projects</a> and{' '}
        <a href="/cv/?type=industry">industry CV</a>.
      </p>
    </div>
    </>
  );
}
