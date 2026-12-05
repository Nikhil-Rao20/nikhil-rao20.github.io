// Profile links strip (Home and Research): where to find Nikhil's work elsewhere.
// rel="me" tells search engines these profiles belong to the same person
// (matches the sameAs list in index.html's JSON-LD).
import type { ReactNode } from 'react';

type Profile = { name: string; href: string; brand: string; icon: ReactNode };

const XLogo = (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="rp__svg">
    <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const PROFILES: Profile[] = [
  { name: 'Google Scholar', brand: 'scholar', href: 'https://scholar.google.com/citations?user=zE6f8d8AAAAJ&hl=en', icon: <i className="ai ai-google-scholar" aria-hidden="true" /> },
  { name: 'LinkedIn', brand: 'linkedin', href: 'https://www.linkedin.com/in/nikhileswara-rao-sulake/', icon: <i className="fab fa-linkedin" aria-hidden="true" /> },
  { name: 'ORCID', brand: 'orcid', href: 'https://orcid.org/0009-0005-8316-0951', icon: <i className="ai ai-orcid" aria-hidden="true" /> },
  { name: 'Semantic Scholar', brand: 's2', href: 'https://www.semanticscholar.org/author/Nikhileswara-Rao-Sulake/2421688297', icon: <i className="ai ai-semantic-scholar" aria-hidden="true" /> },
  { name: 'OpenReview', brand: 'openreview', href: 'https://openreview.net/profile?id=~Nikhileswara_Rao_Sulake1', icon: <span className="rp__badge" aria-hidden="true">OR</span> },
  { name: 'ResearchGate', brand: 'rg', href: 'https://www.researchgate.net/scientific-contributions/Nikhileswara-Rao-Sulake-2330020014', icon: <i className="ai ai-researchgate" aria-hidden="true" /> },
  { name: 'SSRN', brand: 'ssrn', href: 'https://papers.ssrn.com/sol3/cf_dev/AbsByAuth.cfm?per_id=10125264', icon: <i className="ai ai-ssrn" aria-hidden="true" /> },
  { name: 'GitHub', brand: 'github', href: 'https://github.com/Nikhil-Rao20', icon: <i className="fab fa-github" aria-hidden="true" /> },
  { name: 'X', brand: 'x', href: 'https://x.com/s_rao80798', icon: XLogo },
];

export function ResearchProfiles({ className = '', variant = 'pills' }: { className?: string; variant?: 'pills' | 'text' }) {
  // Text variant (Research page): one labelled row of plain links, styled like the paper links.
  if (variant === 'text') {
    return (
      <div className={`rpt ${className}`.trim()} role="navigation" aria-label="Profiles">
        <span className="rpt__label">Find my work on</span>
        <ul className="rpt__list">
          {PROFILES.map((p) => (
            <li key={p.name}>
              <a className="rpt__link" href={p.href} target="_blank" rel="me noopener noreferrer">{p.name}</a>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <div className={`rp ${className}`.trim()} role="navigation" aria-label="Profiles">
      <ul className="rp__list">
        {PROFILES.map((p) => (
          <li key={p.name}>
            <a className={`rp__link rp--${p.brand}`} href={p.href} target="_blank" rel="me noopener noreferrer">
              <span className="rp__icon">{p.icon}</span>
              {p.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
