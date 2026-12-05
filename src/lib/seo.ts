import { useEffect } from 'react';
import { ROUTE_PATHS, type RouteKey } from './routes';

export const SITE_URL = 'https://nikhil-rao20.github.io';
const NAME = 'Nikhileswara Rao Sulake';
const PERSON = { '@id': `${SITE_URL}/#person` };
const WEBSITE = { '@id': `${SITE_URL}/#website` };

type PageSeo = {
  title: string;
  description: string; // keep under ~160 characters
  index: boolean;
  pageType: 'ProfilePage' | 'WebPage' | 'CollectionPage';
};

const PAGES: Record<RouteKey, PageSeo> = {
  'index.html': {
    title: `${NAME} (Nikhil Rao) | AI Engineer and Medical Imaging Researcher`,
    description:
      'Nikhileswara Rao Sulake (Nikhil Rao): AI engineer and medical-imaging researcher at TANUH (IISc), Johns Hopkins University and MBZUAI; B.Tech at RGUKT Nuzvid.',
    index: true,
    pageType: 'ProfilePage',
  },
  'research.html': {
    title: `Research and Publications | ${NAME}`,
    description:
      'Publications by Nikhileswara Rao Sulake in Medical Image Analysis, MICCAI 2026, ICRA and IEEE, plus research competitions and reviewing service.',
    index: true,
    pageType: 'CollectionPage',
  },
  'experiences.html': {
    title: `Experience | ${NAME}`,
    description:
      'Research and engineering roles of Nikhileswara Rao Sulake at Johns Hopkins, MBZUAI, TANUH (IISc), Khalifa University, Stanford Medicine and IIT Kharagpur.',
    index: true,
    pageType: 'WebPage',
  },
  'cv.html': {
    title: `CV | ${NAME}`,
    description:
      'Industry and academic CVs of Nikhileswara Rao Sulake: AI products, research experience and the full publication list, as PDFs.',
    index: true,
    pageType: 'WebPage',
  },
  'products.html': {
    title: `Products: Fidena, Vaidyx and NHA Forgery Detection | ${NAME}`,
    description:
      'Fidena, the on-premise medical-imaging data platform founded by Nikhileswara Rao Sulake, plus Vaidyx and the NHA document-forgery detector he leads at TANUH.',
    index: true,
    pageType: 'CollectionPage',
  },
  'projects.html': {
    title: `Projects | ${NAME}`,
    description:
      'Research and development projects by Nikhileswara Rao Sulake in medical imaging, object detection, document AI and computer vision.',
    index: true,
    pageType: 'CollectionPage',
  },
  'prev_projects.html': {
    title: `Previous Projects | ${NAME}`,
    description: 'Earlier research and development projects by Nikhileswara Rao Sulake.',
    index: false, // thin overlap with /projects/
    pageType: 'CollectionPage',
  },
  'gallery.html': { title: `Gallery | ${NAME}`, description: 'Photo gallery.', index: false, pageType: 'WebPage' },
  'not-found': { title: `Page not found | ${NAME}`, description: 'This page does not exist.', index: false, pageType: 'WebPage' },
};

// Author lists in published order. The site owner is referenced by @id.
const ME = 'Nikhileswara Rao Sulake';
const PUBLICATIONS: {
  headline: string;
  authors: string[];
  venue: string;
  venueType: 'Periodical' | 'Event';
  date: string;
  url?: string;
  doi?: string;
}[] = [
  {
    headline: 'CXR-LT 2026 Challenge: Multi-Center Long-Tailed and Zero-Shot Chest X-ray Classification',
    authors: [
      'Hexin Dong', 'Yi Lin', 'Pengyu Zhou', 'Fengnian Zhao', 'Alan Clint Legasto', 'Juno Cho', 'Dohui Kim',
      'Justin Namuk Kim', 'Mingeon Kim', 'Sunwoo Kwak', 'Gabriel Moyà-Alcover', 'Ky Trung Nguyen', 'Thanh-Huy Nguyen',
      'Ha-Hieu Pham', 'Huy-Hieu Pham', 'Huy Le Pham', ME, 'Aina Tur-Serrano', 'Ruichi Zhang', 'Ang Zu',
      'Adam E. Flanders', 'Zhiyong Lu', 'Ronald M. Summers', 'Mingquan Lin', 'Hao Chen', 'Yuzhe Yang', 'George Shih',
      'Yifan Peng',
    ],
    venue: 'Medical Image Analysis',
    venueType: 'Periodical',
    date: '2026',
    url: 'https://www.sciencedirect.com/science/article/pii/S1361841526004093',
    doi: '10.1016/j.media.2026.104340',
  },
  {
    headline: 'Digital Twin of the Lung from Wearable Biosignals for Real-Time Respiratory Monitoring',
    authors: ['Partha Acharya', ME, 'Soutrik Chakraborty', 'Subhamoy Mandal', 'Suman Chakraborty'],
    venue: 'MICCAI 2026 (Medical Image Computing and Computer Assisted Intervention)',
    venueType: 'Event',
    date: '2026',
    url: 'https://papers.miccai.org/miccai-2026/0280-Paper5574.html',
  },
  {
    headline: 'CIPS-Net: Text-Instructed Conditional Nucleus Instance Segmentation in Histopathology',
    authors: [ME, 'Sai Manikanta Eswar Machara', 'Sivaji Retta', 'Iyyakutti Iyappan Ganapathi', 'Muhammad Owais', 'Irfan Hussain'],
    venue: 'COMPAYL Workshop, MICCAI 2026',
    venueType: 'Event',
    date: '2026',
    url: `${SITE_URL}/cips-net/`,
  },
  {
    headline: 'Speckle-Aware Signal Extraction as an Alternative to Complex Methods for ECG-Free Cardiac Phase Detection',
    authors: [ME, 'Sai Manikanta Eswar Machara', 'Sivaji Retta', 'Iyyakutti Iyappan Ganapathi', 'Muhammad Owais', 'Irfan Hussain'],
    venue: 'ASMUS Workshop, MICCAI 2026',
    venueType: 'Event',
    date: '2026',
    url: `${SITE_URL}/ecg-free-echo/`,
  },
  {
    headline: 'GOOSE-M2F: Adapting Mask2Former for High-Fidelity, Long-Tailed Fine-Grained Semantic Segmentation in Unstructured Outdoor Terrain',
    authors: ['Jyothiraditya Lingam', ME, 'Sai Manikanta Eswar Machara'],
    venue: 'Workshop on Field Robotics, ICRA 2026',
    venueType: 'Event',
    date: '2026',
    url: 'https://arxiv.org/abs/2606.15937',
  },
  {
    headline: 'Benchmarking Input Strategies and Hybrid Loss Functions for Multi-Sequence Abdominal MRI Segmentation',
    authors: [ME, 'Divya Katam', 'Venkata Ganesh Sirela', 'Sivalal Kethavath'],
    venue: 'IEEE Guwahati Subsection Conference (GCON) 2026',
    venueType: 'Event',
    date: '2026',
    url: 'https://ieeexplore.ieee.org/document/11648417',
  },
  {
    headline: 'Uncertainty Quantification and Calibration in Retinal OCT Classification with CNN and MLP-Mixer Models',
    authors: [ME, 'Sivalal Kethavath'],
    venue: 'IEEE Guwahati Subsection Conference (GCON) 2026',
    venueType: 'Event',
    date: '2026',
    url: 'https://ieeexplore.ieee.org/document/11648858',
  },
  {
    headline: 'Loss Design and Architecture Selection for Long-Tailed Multi-Label Chest X-Ray Classification',
    authors: [ME],
    venue: 'arXiv',
    venueType: 'Periodical',
    date: '2026',
    url: 'https://arxiv.org/abs/2603.02294',
  },
];

function scholarlyArticles() {
  return PUBLICATIONS.map((paper) => ({
    '@type': 'ScholarlyArticle',
    headline: paper.headline,
    name: paper.headline,
    datePublished: paper.date,
    author: paper.authors.map((name) => (name === ME ? PERSON : { '@type': 'Person', name })),
    isPartOf: paper.venueType === 'Periodical'
      ? { '@type': 'Periodical', name: paper.venue }
      : { '@type': 'PublicationEvent', name: paper.venue },
    ...(paper.url ? { url: paper.url } : {}),
    ...(paper.doi ? { identifier: `https://doi.org/${paper.doi}`, sameAs: `https://doi.org/${paper.doi}` } : {}),
  }));
}

// Products page: Fidena (his company) and the two TANUH products he leads.
function productNodes() {
  const tanuh = { '@type': 'Organization', name: 'TANUH AI Centre of Excellence, Indian Institute of Science (IISc) Bangalore', url: 'https://www.tanuh.ai/' };
  return [
    {
      '@type': 'Organization',
      '@id': 'https://www.fidena.in/#organization',
      name: 'Fidena Imaging Private Limited',
      alternateName: 'Fidena',
      url: 'https://www.fidena.in/',
      founder: PERSON,
      slogan: 'The trusted data layer for medical imaging',
      foundingDate: '2026-10',
      areaServed: 'India',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Fidena',
      url: 'https://www.fidena.in/',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Medical imaging annotation and dataset platform',
      operatingSystem: 'Windows',
      description:
        'On-premise, PACS-connected annotation and dataset platform that turns a hospital imaging archive into traceable, audit-ready AI training data without images leaving the hospital.',
      publisher: { '@id': 'https://www.fidena.in/#organization' },
      creator: PERSON,
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Vaidyx',
      url: 'https://vaidyx.tanuh.ai/',
      applicationCategory: 'HealthApplication',
      description:
        'Multi-agent system for hospital tumour boards: chronological, source-cited patient case files, a live meeting platform and post-meeting decision summaries.',
      publisher: tanuh,
      contributor: PERSON,
    },
    {
      '@type': 'SoftwareApplication',
      name: 'NHA Document Forgery Detection',
      url: 'https://dpi.tanuh.ai/ForgeryDetection',
      applicationCategory: 'SecurityApplication',
      description:
        'CPU-only forgery detector for health-insurance claim documents, being deployed on the National Health Authority claims system.',
      publisher: tanuh,
      creator: PERSON,
    },
  ];
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.append(tag);
  }
  tag.content = content;
}

function setLink(rel: string, href: string) {
  let tag = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!tag) {
    tag = document.createElement('link');
    tag.rel = rel;
    document.head.append(tag);
  }
  tag.href = href;
}

function setPageJsonLd(data: object) {
  document.head.querySelector('script[data-page-jsonld]')?.remove();
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.dataset.pageJsonld = 'true';
  script.textContent = JSON.stringify(data);
  document.head.append(script);
}

/** Keep title, description, canonical, social tags and page structured data in step with the route. */
export function useSeo(route: RouteKey) {
  useEffect(() => {
    const seo = PAGES[route];
    const path = route === 'not-found' ? window.location.pathname : ROUTE_PATHS[route];
    const url = `${SITE_URL}${path}`;

    document.title = seo.title;
    setMeta('name', 'description', seo.description);
    setMeta('name', 'robots', seo.index ? 'index, follow, max-snippet:-1, max-image-preview:large' : 'noindex, follow');
    if (seo.index) setLink('canonical', url);
    else document.head.querySelector('link[rel="canonical"]')?.remove();
    setMeta('property', 'og:type', route === 'index.html' ? 'profile' : 'website');
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);

    // The site-wide Person and WebSite nodes live in index.html; each page adds
    // its own node (ProfilePage on the home page only, as Google recommends).
    const page = {
      '@type': seo.pageType,
      '@id': `${url}#page`,
      url,
      name: seo.title,
      description: seo.description,
      isPartOf: WEBSITE,
      ...(seo.pageType === 'ProfilePage' ? { mainEntity: PERSON, dateModified: new Date().toISOString().slice(0, 10) } : { about: PERSON }),
    };
    const graph: object[] = [page];
    if (route === 'research.html') graph.push(...scholarlyArticles());
    if (route === 'products.html') graph.push(...productNodes());
    setPageJsonLd({ '@context': 'https://schema.org', '@graph': graph });
  }, [route]);
}
