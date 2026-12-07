import '../styles/research.css';
import type { ReactNode } from 'react';
import { ResearchProfiles } from '../components/ResearchProfiles';

// Research page: Peer-reviewed / Under review / Preprints, then Competitions and Services.
// Only real links are listed; a title without a real link renders as plain text.

type PubLink = { label: string; href: string };
type Pub = {
  img: string;
  alt: string;
  venue: string;
  title: string;
  href?: string;
  authors: ReactNode;
  venueFull?: ReactNode;
  note?: ReactNode;
  links?: PubLink[];
};

// External links open in a new tab; links to pages on this site stay in the tab.
const newTab = (href: string) => (href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener' });

const ME = <strong>Nikhileswara Rao Sulake</strong>;
const EQ = <sup>†</sup>;
const IMG = '/assets/img/publications/';

const PEER_REVIEWED: Pub[] = [
  {
    img: 'cxr_lt_challenge_paper.png',
    alt: 'Chord diagram of co-occurrence between chest X-ray findings such as cardiomegaly, support devices and pleural effusion, from the CXR-LT 2026 Challenge paper',
    venue: 'Medical Image Analysis · 2026',
    title: 'CXR-LT 2026 Challenge: Multi-Center Long-Tailed and Zero-Shot Chest X-ray Classification',
    href: 'https://www.sciencedirect.com/science/article/pii/S1361841526004093',
    authors: <>Hexin Dong, Yi Lin, Pengyu Zhou, Fengnian Zhao, Alan Clint Legasto, Juno Cho, Dohui Kim, Justin Namuk Kim, Mingeon Kim, Sunwoo Kwak, Gabriel Moyà-Alcover, Ky Trung Nguyen, Thanh-Huy Nguyen, Ha-Hieu Pham, Huy-Hieu Pham, Huy Le Pham, {ME}, Aina Tur-Serrano, Ruichi Zhang, Ang Zu, Adam E. Flanders, Zhiyong Lu, Ronald M. Summers, Mingquan Lin, Hao Chen, Yuzhe Yang, George Shih, Yifan Peng</>,
    venueFull: <>Medical Image Analysis (IF: 14.0), 2026</>,
    links: [
      { label: 'Paper', href: 'https://www.sciencedirect.com/science/article/pii/S1361841526004093' },
      { label: 'BibTeX', href: '/bib/cxr-lt-2026-challenge.bib' },
    ],
  },
  {
    img: 'lung_digital_twin_paper.png',
    alt: 'Three-stage lung digital twin pipeline: Pan-Tompkins QRS detection on wearable ECG, ECG-derived respiration and breathing rate, then real-time 3D lung animation from a segmented CT scan',
    venue: 'MICCAI 2026 · Main conference',
    title: 'Digital Twin of the Lung from Wearable Biosignals for Real-Time Respiratory Monitoring',
    href: 'https://doi.org/10.1007/978-3-032-38186-6_48',
    authors: <>Partha Acharya, {ME}, Soutrik Chakraborty, Subhamoy Mandal, Suman Chakraborty</>,
    venueFull: <>29<sup>th</sup> Medical Image Computing and Computer Assisted Intervention (MICCAI), 2026, main conference. Lecture Notes in Computer Science, pp. 507–516</>,
    links: [
      { label: 'Paper', href: 'https://doi.org/10.1007/978-3-032-38186-6_48' },
      { label: 'Code', href: 'https://github.com/Nikhil-Rao20/Digital_Twin' },
      { label: 'Project page', href: '/lung-digital-twin/' },
      { label: 'BibTeX', href: '/lung-digital-twin/#bibtex' },
    ],
  },
  {
    img: 'ecg_free_cardiac_paper.png',
    alt: 'Method overview for ECG-free cardiac phase detection: complex optical-flow and Hilbert-envelope proxies fail under speckle, while a simple speckle-transparent intensity proxy from the structural B-mode component finds end-diastole and end-systole frames on EchoNet-Dynamic and CAMUS',
    venue: 'ASMUS Workshop · MICCAI 2026',
    title: 'Speckle-Aware Signal Extraction as an Alternative to Complex Methods for ECG-Free Cardiac Phase Detection',
    href: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=zE6f8d8AAAAJ&citation_for_view=zE6f8d8AAAAJ:2osOgNQ5qMEC',
    authors: <>{ME}, Sai Manikanta Eswar Machara, Sivaji Retta, Iyyakutti Iyappan Ganapathi, Muhammad Owais, Irfan Hussain</>,
    venueFull: <>ASMUS Workshop, 29<sup>th</sup> Medical Image Computing and Computer Assisted Intervention (MICCAI), 2026</>,
    links: [
      { label: 'Code', href: 'https://github.com/Nikhil-Rao20/ECG_Free_Echo' },
      { label: 'Project page', href: '/ecg-free-echo/' },
      { label: 'SSRN preprint', href: 'https://doi.org/10.2139/ssrn.6145911' },
      { label: 'BibTeX', href: '/ecg-free-echo/#bibtex' },
    ],
  },
  {
    img: 'cips_net_paper.png',
    alt: 'CIPS-Net architecture: a DINOv2 and CNN image encoder and a BioClinicalBERT text encoder fuse through language-guided attention in a U-Net decoder with heads for text-instructed nucleus instance segmentation in histopathology',
    venue: 'COMPAYL Workshop · MICCAI 2026',
    title: 'CIPS-Net: Text-Instructed Conditional Nucleus Instance Segmentation Network in Histopathology',
    href: '/cips-net/',
    authors: <>{ME}{EQ}, Sai Manikanta Eswar Machara{EQ}, Sivaji Retta, Iyyakutti Iyappan Ganapathi, Muhammad Owais, Irfan Hussain</>,
    venueFull: <>COMPAYL Workshop, 29<sup>th</sup> Medical Image Computing and Computer Assisted Intervention (MICCAI), 2026</>,
    links: [
      { label: 'Code', href: 'https://github.com/Nikhil-Rao20/CIPS_Net' },
      { label: 'Project page', href: '/cips-net/' },
      { label: 'BibTeX', href: '/cips-net/#bibtex' },
    ],
  },
  {
    img: 'goose-m2f.png',
    alt: 'GOOSE-M2F architecture: an outdoor terrain image passes through a backbone, pixel decoder, feature refinement module and Mask2Former transformer decoder to a fine-grained semantic segmentation map',
    venue: 'Workshop on Field Robotics · ICRA 2026',
    title: 'GOOSE-M2F: Adapting Mask2Former for High-Fidelity, Long-Tailed Fine-Grained Semantic Segmentation in Unstructured Outdoor Terrain',
    href: 'https://arxiv.org/abs/2606.15937',
    authors: <>Jyothiraditya Lingam, {ME}, Sai Manikanta Eswar Machara</>,
    venueFull: <>Workshop on Field Robotics, 43<sup>rd</sup> IEEE International Conference on Robotics and Automation (ICRA), 2026</>,
    note: <>Top 3, GOOSE 2D Fine-Grained Semantic Segmentation Challenge</>,
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2606.15937' },
      { label: 'Code', href: 'https://github.com/Aditya-Lingam-9000/GOOSE-M2F' },
      { label: 'BibTeX', href: '/bib/goose-m2f.bib' },
    ],
  },
  {
    img: 'multi_sequence_mri_paper.png',
    alt: 'Experimental setup for abdominal MRI segmentation on CHAOS T1 and T2 sequences: U-Net and nnU-Net with single- and multi-sequence inputs and hybrid losses, predicting liver, kidney and spleen masks',
    venue: 'IEEE GCON 2026',
    title: 'Benchmarking Input Strategies and Hybrid Loss Functions for Multi-Sequence Abdominal MRI Segmentation',
    href: 'https://ieeexplore.ieee.org/document/11648417',
    authors: <>{ME}, Divya Katam, Venkata Ganesh Sirela, Sivalal Kethavath</>,
    venueFull: <>IEEE Guwahati Subsection Conference (GCON) 2026</>,
    links: [
      { label: 'Paper', href: 'https://ieeexplore.ieee.org/document/11648417' },
      { label: 'BibTeX', href: '/bib/multi-sequence-mri-gcon2026.bib' },
    ],
  },
  {
    img: 'mlp_mixer_paper.png',
    alt: 'Workflow for retinal OCT classification: augmented OCT scans train CNN and MLP-Mixer models, tested for accuracy, uncertainty and calibration error (ECE, MCE, ACE)',
    venue: 'IEEE GCON 2026',
    title: 'Uncertainty Quantification and Calibration in Retinal OCT Classification with CNN and MLP-Mixer Models',
    href: 'https://ieeexplore.ieee.org/document/11648858',
    authors: <>{ME}, Sivalal Kethavath</>,
    venueFull: <>IEEE Guwahati Subsection Conference (GCON) 2026</>,
    links: [
      { label: 'Paper', href: 'https://ieeexplore.ieee.org/document/11648858' },
      { label: 'Code', href: 'https://github.com/Nikhil-Rao20/Eye_OCT_Research' },
      { label: 'BibTeX', href: '/bib/oct-uncertainty-gcon2026.bib' },
    ],
  },
];

const UNDER_REVIEW: Pub[] = [
  {
    img: 'hyperbolic.png',
    alt: 'Pipeline diagram: frozen CLIP ViT-B/16 encoder with a trainable adapter maps medical images into a Poincare space, where distance from the real-sample cluster flags deepfakes',
    venue: 'IEEE Transactions on Image Processing · Under review',
    title: 'A Hyperbolic One-Class Fine-Tuning of Foundation Models for Robust Medical Deepfake Detection',
    authors: <>Saurabh Sharma{EQ}, Sai Manikanta Eswar Machara{EQ}, {ME}{EQ}, Sivalal Kethavath, Phaneendra K. Yalavarthy</>,
    venueFull: <>Manuscript ID: TIP-40302-2026</>,
  },
  {
    img: 'taru_net_paper.png',
    alt: 'TARU-Net pipeline in seven blocks: lung CT slices pass through a U-Net style segmentation network to binary lung masks, then 3D volume reconstruction and visualization',
    venue: 'SPIE Journal of Medical Imaging · Under review',
    title: 'TARU-Net: Topology-Aware Deep Learning for High-Fidelity Lung CT Segmentation and Volume Visualization',
    authors: <>Partha Acharya, Soutrik Chakraborty, {ME}, Aishik Sen, Amitabha Chattopadhyay, Subhamoy Mandal, Suman Chakraborty</>,
    venueFull: <>Manuscript ID: JMI-260545P-1</>,
  },
  {
    img: 'cnn_isurf.jpg',
    alt: 'Flowchart of the hybrid CNN-iSURF method: SURF keypoints and Sobel gradients are filtered, 32x32 patches get deep CNN features, and matches between two brain MRI scans are kept by similarity score',
    venue: 'IEEE Transactions on Image Processing · Under review',
    title: 'Hybrid CNN-iSURF Feature Extraction: A Robust Approach for Image Matching Using Deep Learning and Keypoint-Based Descriptors',
    authors: <>Partha Acharya, Harsh Vardhan, Vineeth Bhanukoti, {ME}, Soutrik Chakraborty, Subhamoy Mandal, Suman Chakraborty</>,
  },
  {
    img: 'neural_transfer.png',
    alt: 'Neural style transfer for driving-data augmentation: a road image plus a rain style image produce a stylized, rainy version of the same road scene',
    venue: 'ICVGIP 2026 · Under review',
    title: 'Image Data Augmentation for Autonomous Vehicle Dataset using Neural Style Transfer',
    authors: <>Partha Acharya, Soutrik Chakraborty, {ME}, Subhamoy Mandal, Suman Chakraborty</>,
    venueFull: <>Indian Conference on Computer Vision, Graphics and Image Processing (ICVGIP) 2026</>,
  },
];

const PREPRINTS: Pub[] = [
  {
    img: 'dettreechain.svg',
    alt: 'Diagram of an N-ary block tree: blocks are produced in parallel lanes, each block placed in a slot derived from its parent and lane, with lanes linked as hash chains',
    venue: 'Cryptology ePrint Archive · 2026',
    title: 'DetTreeChain: Parallel Block Production on an N-ary Block Tree with Bounded Lane Divergence',
    href: 'https://eprint.iacr.org/2026/2855',
    authors: <>Mahesh Karri, {ME}</>,
    venueFull: <>Cryptology ePrint Archive, Paper 2026/2855</>,
    links: [
      { label: 'ePrint', href: 'https://eprint.iacr.org/2026/2855' },
      { label: 'PDF', href: 'https://eprint.iacr.org/2026/2855.pdf' },
      { label: 'BibTeX', href: '/bib/dettreechain.bib' },
    ],
  },
  {
    img: 'minder_paper.png',
    alt: 'Radar charts comparing R2 and MAE of classical ML, ensemble and deep learning models at 12 and 24 weeks, from the MINDER depression-score study',
    venue: 'arXiv · 2026',
    title: 'MINDER: Machine Learning Framework for Depression Score Analysis in Mindfulness Interventions across Medically Complex Patients',
    authors: <>{ME}, Sai Manikanta Eswar Machara, Divya Katam, Sivalal Kethavath</>,
  },
  {
    img: 'loss_design_long_tail_paper.png',
    alt: 'Grid of chest X-ray heatmaps comparing where ResNet, DenseNet, EfficientFormerV2-S and ConvNeXt models attend for several findings, from the long-tailed CXR classification paper',
    venue: 'arXiv · 2026',
    title: 'Loss Design and Architecture Selection for Long-Tailed Multi-Label Chest X-Ray Classification',
    href: 'https://arxiv.org/abs/2603.02294',
    authors: <>{ME}</>,
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2603.02294' },
      { label: 'Code', href: 'https://github.com/Nikhil-Rao20/Long_Tail' },
      { label: 'Project page', href: '/cxr-lt/' },
      { label: 'BibTeX', href: '/bib/long-tail-cxr-loss-design.bib' },
    ],
  },
  {
    img: 'yolov11_paper.png',
    alt: 'YOLOv11 architecture diagram showing the backbone of Conv and C3K2 blocks with SPPF and C2PSA, the upsample-and-concat neck, and three Detect heads',
    venue: 'arXiv · 2026',
    title: 'YOLOv11 Demystified: A Practical Guide to High-Performance Object Detection',
    href: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=zE6f8d8AAAAJ&citation_for_view=zE6f8d8AAAAJ:u5HHmVD_uO8C',
    authors: <>{ME}</>,
    venueFull: <>arXiv:2604.03349, 2026; earlier version on Medium (Analytics Vidhya), 2024</>,
    note: <>100+ citations on Google Scholar</>,
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2604.03349' },
      { label: 'Medium', href: 'https://medium.com/@nikhil-rao-20/yolov11-explained-next-level-object-detection-with-enhanced-speed-and-accuracy-2dbe2d376f71' },
      { label: 'BibTeX', href: '/bib/yolov11-architecture-explained.bib' },
    ],
  },
  {
    img: 'alzheimer_paper.png',
    alt: "MRI acquisition illustration: slice selection on a head profile, and frequency and phase encoding gradients across an axial brain scan, from the Alzheimer's MRI survey",
    venue: 'Authorea Preprints · 2025',
    title: "Survey on Deep Learning and Explainable AI for Magnetic Resonance Imaging Based Alzheimer's Disease Classification",
    href: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=zE6f8d8AAAAJ&citation_for_view=zE6f8d8AAAAJ:9yKSN-GCB0IC',
    authors: <>{ME}, Sidharth Pancholi</>,
    links: [
      { label: 'TechRxiv', href: 'https://www.techrxiv.org/doi/pdf/10.36227/techrxiv.176231563.32545081' },
      { label: 'BibTeX', href: '/bib/alzheimers-mri-xai-survey.bib' },
    ],
  },
];

type Award = { rank: string; event: ReactNode; year: string };

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener">{children}</a>
);

const CHALLENGES: Award[] = [
  { rank: 'Top 3', year: '2026', event: <><Ext href="https://arxiv.org/abs/2606.15937">GOOSE 2D Fine-Grained Semantic Segmentation Challenge</Ext>, ICRA 2026</> },
  { rank: '5th place of 68 teams', year: '2026', event: <Ext href="https://www.sciencedirect.com/science/article/pii/S1361841526004093">CXR-LT 2026 Challenge (ISBI 2026)</Ext> },
  { rank: 'Finalist (Top 10, Track 1)', year: '2025', event: <><Ext href="https://bhi.embs.org/2025/data-competition/">IEEE EMBS Biomedical &amp; Health Informatics (BHI) Conference Data Competition</Ext></> },
  { rank: 'Top 22', year: '2024', event: <><Ext href="https://maic.or.kr/challenge/51/public-ranking">Multimodal AI4TB Challenge (MAIC)</Ext>, Seoul National University Hospital (SNUH)</> },
];

const HACKATHONS: Award[] = [
  { rank: 'Top 3', year: '2026', event: <>Health-a-thon 2026 Grand Finale (Cancer Care Track) by Koita Foundation and KCDH, IIT Bombay, with <Ext href="https://vaidyx.tanuh.ai/">Vaidyx</Ext> (1,400+ teams)</> },
  { rank: '2nd Place (National)', year: '2026', event: <><Ext href="https://nha.gov.in/hackathon#:~:text=Nikhileswara%20Rao%20Sulake">AB PM-JAY Auto-Adjudication Hackathon</Ext> by NHA and IISc Bangalore</> },
  { rank: 'Top 5 Finalists', year: '2025', event: <>Smart India Hackathon (SIH) 2025, Hardware Edition, with <a href="/articles/sih-drone.html">DRISTI</a>, an autonomous disaster-response drone</> },
  { rank: 'Top 1', year: '2025', event: <><Ext href="https://www.linkedin.com/feed/update/urn:li:activity:7350472719756374016/">AI 4 Andhra Police Hackathon</Ext>, digitising handwritten multilingual documents</> },
  { rank: '2nd Runner-Up', year: '2024', event: <><Ext href="https://www.linkedin.com/posts/nikhileswara-rao-sulake_knowledge-ai-research-activity-7280180242139230208-rNWK?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD7EcjcBV-AIMWnWBDJNNsY1CH8I8YMpRM8">Intel AI Hackathon 2024</Ext>, IEEE INDICON 2024 at IIT Kharagpur</> },
];

const SERVICES: Award[] = [
  { rank: 'Reviewer', year: '2026', event: <Ext href="https://icvgip.in/">Indian Conference on Computer Vision, Graphics and Image Processing (ICVGIP)</Ext> },
  { rank: 'Reviewer', year: '2025', event: <>European Journal of Computer Sciences and Informatics</> },
];

const GRANTS: Award[] = [
  { rank: 'Travel Grant', year: '2026', event: <><Ext href="https://miccai.org/conference-awards/miccai-registration-and-travel-grants/">MICCAI 2026 Registration and Travel Grant</Ext> (USD 2,500 with MICCAI Society membership), one of 15 awarded</> },
];

function PubList({ pubs }: { pubs: Pub[] }) {
  return (
    <ul className="res-pubs">
      {pubs.map((p) => (
        <li className="res-pub" key={p.title}>
          <div className="res-thumb">
            <img loading="lazy" decoding="async" width="320" height="236" src={(IMG + p.img).replace(/\.(png|jpe?g)$/, '.webp')} alt={p.alt} />
          </div>
          <div className="res-body">
            <p className="res-venue">{p.venue}</p>
            <p className="res-title">
              {p.href ? <a href={p.href} {...newTab(p.href)}>{p.title}</a> : p.title}
            </p>
            <p className="res-authors">{p.authors}</p>
            {p.venueFull && <p className="res-venue-full">{p.venueFull}</p>}
            {p.note && <p className="res-note">{p.note}</p>}
            {p.links && p.links.length > 0 && (
              <div className="res-links">
                {p.links.map((l) => (
                  <a key={l.label} className="res-link" href={l.href} {...newTab(l.href)} aria-label={`${l.label}: ${p.title}`}>{l.label}</a>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function AwardTable({ caption, rows }: { caption: string; rows: Award[] }) {
  return (
    <table className="res-awards">
      <caption>{caption}</caption>
      <thead><tr><th scope="col">Result</th><th scope="col">Event</th><th scope="col">Year</th></tr></thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <td className="res-rank">{r.rank}</td>
            <td className="res-event">{r.event}</td>
            <td className="res-year">{r.year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Research() {
  return (
    <>
   <div className="spacer-div-3 hidden-xs hidden-xs"></div>

   {/*  Main content     */}
   <div id="main-container" className="container res-page">

      <div className="row">
         <div className="col-sm-12">
                  <h1>Research</h1>
                  <p>
                     I'm Nikhil Rao (Nikhileswara Rao Sulake). This page collects my research publications and preprints across computer vision, medical imaging, multimodal learning and clinically oriented deep learning, including a co-authored paper in Medical Image Analysis, three MICCAI 2026 papers (a main-conference paper as second author, plus first-author and co-first-author workshop papers), two first-author IEEE GCON 2026 papers, an ICRA 2026 workshop paper, and a sole-author YOLOv11 preprint with more than 100 citations.
                  </p>
                  <ResearchProfiles variant="text" />

            <div className="res-jump" role="navigation" aria-label="On this page">
               <ul>
                  <li><a href="#peer-reviewed">Peer-reviewed</a> <span className="res-n">{PEER_REVIEWED.length}</span></li>
                  <li><a href="#under-review">Under review</a> <span className="res-n">{UNDER_REVIEW.length}</span></li>
                  <li><a href="#preprints">Preprints</a> <span className="res-n">{PREPRINTS.length}</span></li>
                  <li><a href="#competitions">Competitions and grants</a></li>
                  <li><a href="#services">Services</a></li>
               </ul>
            </div>

            <section id="peer-reviewed" className="res-section">
               <h3 className="push-down-4"><span>Peer-reviewed</span></h3>
               <PubList pubs={PEER_REVIEWED} />
            </section>

            <section id="under-review" className="res-section">
               <h3 className="push-down-4"><span>Under review</span></h3>
               <PubList pubs={UNDER_REVIEW} />
            </section>

            <section id="preprints" className="res-section">
               <h3 className="push-down-4"><span>Preprints</span></h3>
               <PubList pubs={PREPRINTS} />
               <p className="res-footnote">† Equal contribution</p>
            </section>

            <section id="competitions" className="res-section">
               <h3 className="push-down-4"><span>Competitions and grants</span></h3>
               <AwardTable caption="Research challenges" rows={CHALLENGES} />
               <AwardTable caption="Hackathons" rows={HACKATHONS} />
               <AwardTable caption="Grants" rows={GRANTS} />
            </section>

            <section id="services" className="res-section">
               <h3 className="push-down-4"><span>Services</span></h3>
               <AwardTable caption="Peer review" rows={SERVICES} />
            </section>

         </div>
      </div>

   </div>
    </>
  );
}
