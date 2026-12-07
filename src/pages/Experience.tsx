import type { ReactNode } from 'react';

// Experience as a "role ledger": one row per role with logo, role, advisor,
// a one-line outcome (only where the site already states one) and dates.
type Role = {
  org: string;
  logo: string;
  alt: string;
  role: string;
  advisors?: ReactNode;
  did?: ReactNode;
  dates: string;
  current?: boolean;
};

const IMG = '/assets/img/company/';

// Intrinsic sizes of the WebP logos, so the browser reserves their space (no layout shift).
const LOGO_SIZES: Record<string, [number, number]> = {
  coreai: [180, 67], gdsc: [180, 88], harvard_medical_school: [149, 180], iiser_logo: [180, 101],
  iit_kgp_logo: [161, 180], jhu_logo: [169, 180], khalifa_uni_logo: [175, 180], mbzuai_logo: [180, 152],
  neural_nurture: [180, 180], parabola: [157, 160], 'rgukt-alumni': [180, 180], stanford_medicine_logo: [155, 180],
  tanuh_logo: [180, 173], 'fidena-icon': [143, 180],
};
const logoSize = (logo: string) => {
  const size = LOGO_SIZES[logo.replace(/^.*\//, '').replace(/\.\w+$/, '')];
  return size ? { width: size[0], height: size[1] } : {};
};
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

const ACADEMIC: Role[] = [
  {
    org: 'Johns Hopkins University', logo: 'jhu_logo.png',
    alt: 'Johns Hopkins University logo: blue shield with an open book, a globe and the Maryland flag pattern',
    role: 'Research Assistant, BodyMaps',
    advisors: <a href="https://www.zongweiz.com/" {...ext}>Prof. Zongwei Zhou</a>,
    did: 'Sparse-view CT reconstruction from a few X-ray views, with a focus on evaluation on real scanner projections and structure-level metrics.',
    dates: 'Nov 2026', current: true,
  },
  {
    org: 'TANUH AI CoE, IISc Bangalore', logo: 'tanuh_logo.png',
    alt: 'TANUH logo: a green-blue medical cross inside a hexagon ringed by connected nodes, above the word TANUH (TANUH AI CoE, IISc Bangalore)',
    role: 'Engineering Intern',
    advisors: <a href="https://cds.iisc.ac.in/faculty/yalavarthy/" {...ext}>Prof. Phaneendra K. Yalavarthy</a>,
    did: <>Estimating kidney function (eGFR) from kidney ultrasound and clinical data in the Renal Vertical. Also tech lead of <a href="/products/#vaidyx">Vaidyx</a> and lead developer of the <a href="/products/#forgery-detection">NHA document-forgery detector</a>.</>,
    dates: 'May 2026', current: true,
  },
  {
    org: 'MBZUAI, Abu Dhabi', logo: 'mbzuai_logo.png',
    alt: 'MBZUAI (Mohamed bin Zayed University of Artificial Intelligence) logo: connected dots in a gradient from cyan to deep blue',
    role: 'Research Assistant',
    advisors: <a href="https://mbzuai.ac.ae/academics/faculty-directory/yanding-zhao" {...ext}>Prof. Yanding Zhao</a>,
    did: 'AutoPath, an agentic multimodal framework for gigapixel pathology slides; predicting whole-genome duplication in cervical and ovarian cancer from H&E slides.',
    dates: 'May 2026', current: true,
  },
  {
    org: 'Khalifa University of Science and Technology', logo: 'khalifa_uni_logo.png',
    alt: 'Khalifa University logo: blue interlocking star mark above the name in Arabic and English',
    role: 'Research Collaborator',
    advisors: <><a href="https://khazna.ku.ac.ae/en/persons/iyyakutti-iyappan-ganapathi/" {...ext}>Dr. Iyyakutti Iyappan Ganapathi</a>, <a href="https://www.ku.ac.ae/college-people/muhammad-owais/" {...ext}>Dr. Muhammad Owais</a> and <a href="https://www.ku.ac.ae/college-people/irfan-hussain" {...ext}>Prof. Irfan Hussain</a></>,
    did: <>Co-first author of <a href="/cips-net/">CIPS-Net</a> (COMPAYL Workshop, MICCAI 2026) and first author of <a href="/ecg-free-echo/">ECG-free cardiac phase detection</a> (ASMUS Workshop, MICCAI 2026).</>,
    dates: 'Aug 2025 – Mar 2026',
  },
  {
    org: 'Stanford Medicine', logo: 'stanford_medicine_logo.png',
    alt: 'Stanford Medicine logo: cardinal-red shield with a tree, a knot pattern and the staff of Asclepius',
    role: 'Molecular Imaging Fellowship',
    advisors: <><a href="https://med.stanford.edu/profiles/arutselvan-natarajan" {...ext}>Dr. Arutselvan Natarajan</a> and <a href="https://med.stanford.edu/profiles/frezghi-habte" {...ext}>Dr. Frezghi Habte</a></>,
    did: 'Brain MRI and AI for Alzheimer’s disease detection.',
    dates: 'Jun 2025 – Aug 2025',
  },
  {
    org: 'IIT Kharagpur, SMST', logo: 'iit_kgp_logo.png',
    alt: 'IIT Kharagpur logo: blue gear-edged seal with a tree rising from an open book and the year 1951',
    role: 'Summer Intern and Research Collaborator',
    advisors: <><a href="https://sites.google.com/site/smandalbiomed/home" {...ext}>Dr. Subhamoy Mandal</a> and <a href="https://www.linkedin.com/in/partha-acharya-b7664b11/" {...ext}>Mr. Partha Acharya</a></>,
    did: <>Real-time 3D <a href="/lung-digital-twin/">lung digital twin</a> from a wearable ECG lead (MICCAI 2026, main conference) and <a href="/taru-net/coming-soon.html">TARU-Net</a> for lung CT segmentation and 3D reconstruction (under review, SPIE JMI).</>,
    dates: 'May 2025', current: true,
  },
  {
    org: 'Harvard Medical School', logo: 'harvard_medical_school.png',
    alt: 'Harvard Medical School logo: red shield with three open books reading VERITAS above a white rampant lion',
    role: 'Research Collaborator',
    advisors: <a href="https://scholar.google.com/citations?user=SRdx2PwAAAAJ&hl=en" {...ext}>Dr. Bhaskara Chintada</a>,
    did: <>Multi-task U-Nets for <a href="/articles/multitask-oct.html">joint denoising and segmentation of retinal OCT and OCTA images</a>, studying where the decoder should split between the two tasks.</>,
    dates: 'Feb 2025 – Jan 2026',
  },
  {
    org: 'IISER, Trivandrum', logo: 'iiser_logo.png',
    alt: 'IISER Thiruvananthapuram logo: blue and black curved lines forming a stylized fish shape between the words IISER and THIRUVANANTHAPURAM',
    role: 'Research Collaborator',
    advisors: <a href="https://www.iisertvm.ac.in/faculty/rajisusanmathew" {...ext}>Asst. Prof. Raji Susan Mathew</a>,
    did: <><a href="/articles/thyroid.html">Thyroid nodule segmentation in ultrasound</a>, with a quantitative comparison of U-Net family models and loss functions.</>,
    dates: 'Apr 2024 – Sep 2024',
  },
];

const INDUSTRY: Role[] = [
  {
    org: 'Fidena Imaging Pvt. Ltd.', logo: '/assets/img/products/fidena-icon.png',
    alt: 'Fidena logo: black shield with a teal accent forming a stylized letter F',
    role: 'Founder',
    did: <>Building <a href="/products/#fidena">Fidena</a>, an on-premise, PACS-connected annotation and dataset platform that turns hospital imaging archives into audit-ready training data for medical AI.</>,
    dates: 'Oct 2026', current: true,
  },
  {
    org: 'Neural Nurture', logo: 'neural_nurture.png',
    alt: 'Neural Nurture logo: line drawing of a tree whose branches end in circular nodes, inside a circle',
    role: 'Research Intern - LLM',
    did: 'Project Lens: white-box and black-box attacks measuring personally identifiable information (PII) leakage from open-source LLMs.',
    dates: 'Aug 2025 – Nov 2025',
  },
  {
    org: 'CoreAI Technologies', logo: 'coreai.png',
    alt: 'CoreAI Technologies logo: the word Core in dark red followed by AI in a circular badge',
    role: 'AI Research Engineer',
    did: <>Deep learning for brain MRI based Alzheimer’s disease classification, which grew into a <a href="https://doi.org/10.36227/techrxiv.176231563.32545081" target="_blank" rel="noopener">survey preprint</a>, and a presentation on brain MRI acquisition theory.</>,
    dates: 'Jan 2025 – Mar 2025',
  },
  {
    org: 'Parabola9', logo: 'parabola.png',
    alt: 'Parabola9 logo: navy pinwheel of circuit-trace shapes ending in small circles',
    role: 'AI Developer',
    did: 'Real-time traffic accident and incident detection from video using video captioning models, from data annotation to the model pipeline.',
    dates: 'Dec 2024 – Mar 2025',
  },
];

const EXTRA: Role[] = [
  {
    org: 'RGUKT Nuzvid', logo: 'rgukt-alumni.png',
    alt: 'RGUKT Nuzvid alumni association logo: a red figure wearing a graduation cap with arms raised, inside a navy gear',
    role: 'President - Alumni Relations', dates: 'Mar 2023 – Oct 2025',
  },
  {
    org: 'Google Developer Student Clubs', logo: 'gdsc.png',
    alt: 'Google Developer Student Clubs logo: angle brackets in Google red, blue, green and yellow',
    role: 'AI & ML Head', dates: 'Aug 2023 – Aug 2024',
  },
];

function Ledger({ title, roles }: { title: string; roles: Role[] }) {
  return (
    <section className="xp-section">
      <h3 className="push-down-4"><span>{title}</span></h3>
      <ul className="xp-list">
        {roles.map((r) => (
          <li className="xp-role" key={r.org + r.role}>
            <div className="xp-logo"><img loading="lazy" decoding="async" src={(r.logo.startsWith('/') ? r.logo : IMG + r.logo).replace(/\.png$/, '.webp')} alt={r.alt} {...logoSize(r.logo)} /></div>
            <div className="xp-body">
              <div className="xp-top">
                <div>
                  <h4 className="xp-org">{r.org}</h4>
                  <p className="xp-title">{r.role}</p>
                </div>
                <p className="xp-dates">{r.current ? <>{r.dates} – <span className="xp-now">Present</span></> : r.dates}</p>
              </div>
              {r.advisors && <p className="xp-adv">with {r.advisors}</p>}
              {r.did && <p className="xp-did">{r.did}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Experience() {
  return (
    <>
      <div className="spacer-div-3 hidden-xs"></div>
      <div id="main-container" className="container xp-page">
        <h1>Professional Experience</h1>
        <p className="exp-lead">
          Research and engineering roles of Nikhil Rao (Nikhileswara Rao Sulake): currently with TANUH AI CoE (IISc Bangalore),
          Johns Hopkins University (BodyMaps), MBZUAI and IIT Kharagpur, and founder of Fidena Imaging; earlier at Stanford Medicine,
          Khalifa University, Harvard Medical School and IISER Thiruvananthapuram, and in industry at Neural Nurture, CoreAI and Parabola9.
        </p>
        <Ledger title="Academic Collaborations" roles={ACADEMIC} />
        <Ledger title="Industry Experience" roles={INDUSTRY} />
        <Ledger title="Extra-Curricular" roles={EXTRA} />
      </div>
    </>
  );
}
