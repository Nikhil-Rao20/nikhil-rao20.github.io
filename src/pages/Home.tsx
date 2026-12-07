import '../styles/pages/home.css';
import { ResearchProfiles } from '../components/ResearchProfiles';

export function Home() {
  return (
    <>


      {/*  navbar include  */}


      <div className="spacer-div-3 hidden-xs hidden-xs"></div>

      {/*  Main content     */}
      <div id="main-container" className="container">

        <div className="row">
          <div className="col-sm-4">
            <img className="center-block img img-responsive img-thumbnail" width="600" height="600" src="/assets/img/nikhileswara-rao-sulake-360.webp" srcSet="/assets/img/nikhileswara-rao-sulake-360.webp 360w, /assets/img/nikhileswara-rao-sulake-600.webp 600w" sizes="(min-width: 768px) 270px, 180px" fetchPriority="high" alt="Portrait of Nikhileswara Rao Sulake (Nikhil Rao) in a grey suit, white shirt and navy tie against a plain light-grey background" />

            <p id="title">Founding AI Lead and Medical Imaging Researcher<br />
              <span id="program">Final-year B.Tech, Computer Science and Engineering</span>
            </p>

            <table className="table" id="contact-table">
              <tbody>
                <tr>
                  <td style={{ "width": "30px" }}><i className="fas fa-home"></i></td>
                  <td>
                    Nandyal, Andhra Pradesh, India
                  </td>
                </tr>
                <tr>
                  <td style={{ "width": "30px" }}><i className="fas fa-university"></i></td>
                  <td>
                    RGUKT Nuzvid
                  </td>
                </tr>
                <tr>
                  <td><i className="fas fa-at"></i></td>
                  <td><a href="mailto:nikhil01446@gmail.com">nikhil01446@gmail.com</a></td>
                </tr>
                <tr>
                  <td><i className="ai ai-google-scholar"></i></td>
                  <td><a href="https://scholar.google.com/citations?user=zE6f8d8AAAAJ&hl=en" target="_blank">Google Scholar</a></td>
                </tr>
                <tr>
                  <td><i className="fab fa-linkedin"></i></td>
                  <td><a href="https://www.linkedin.com/in/nikhileswara-rao-sulake/" target="_blank">LinkedIn</a></td>
                </tr>
                <tr>
                  <td><i className="fas fa-file-pdf"></i></td>
                  <td><a href="/cv/">CV</a></td>
                </tr>
              </tbody>
            </table>

          </div>
          <div className="col-sm-8">
            <h1 className="home-name montserrat">Nikhileswara Rao Sulake <span className="home-name__alias">(Nikhil Rao)</span></h1>
            <p>

              Hello, I'm Nikhil Rao, a final-year undergraduate student in Computer Science and Engineering at <a href="https://rguktn.ac.in/" target="_blank" rel="noopener noreferrer">RGUKT (Rajiv Gandhi University of Knowledge Technologies)</a>, India. I build AI products and do research in deep learning, computer vision and medical imaging. I am currently an Engineering Intern at <a href="https://www.tanuh.ai/" target="_blank" rel="noopener noreferrer">TANUH AI CoE</a>, <a href="https://www.iisc.ac.in/" target="_blank" rel="noopener noreferrer">IISc Bangalore</a> under the guidance of <a href="https://cds.iisc.ac.in/faculty/yalavarthy/">Prof. Phaneendra K. Yalavarthy</a> in the Renal Vertical, where I also lead technology development as tech lead of <a href="/products/#vaidyx">Vaidyx</a> and lead developer of the <a href="/products/#forgery-detection">NHA document-forgery detector</a>. I am also a Research Assistant at <a href="https://www.jhu.edu/" target="_blank" rel="noopener noreferrer">Johns Hopkins University</a> in the BodyMaps program under the guidance of <a href="https://www.zongweiz.com/" target="_blank" rel="noopener noreferrer">Prof. Zongwei Zhou</a>, and at <a href="https://mbzuai.ac.ae/" target="_blank" rel="noopener noreferrer">MBZUAI</a>, Abu Dhabi under the guidance of <a href="https://mbzuai.ac.ae/academics/faculty-directory/yanding-zhao" target="_blank" rel="noopener noreferrer">Prof. Yanding Zhao</a>. I am also the founder of <a href="/products/#fidena">Fidena Imaging Pvt. Ltd.</a> Thank you for visiting my profile.<br /><br />

              I previously interned at <a href="https://med.stanford.edu/" target="_blank" rel="noopener noreferrer">Stanford Medicine</a> under the guidance of <a href="https://profiles.stanford.edu/arutselvan-natarajan" target="_blank" rel="noopener noreferrer">Dr. Arutselvan Natarajan</a> and{' '}
              <a href="https://profiles.stanford.edu/frezghi-habte" target="_blank" rel="noopener noreferrer">Dr. Frezghi Habte</a>, and at <a href="http://www.iitkgp.ac.in/" target="_blank" rel="noopener noreferrer">IIT Kharagpur</a> with <a href="https://www.linkedin.com/in/partha-acharya-b7664b11/" target="_blank" rel="noopener noreferrer">Mr. Partha Acharya</a> (<a href="https://www.linkedin.com/company/tata-consultancy-services/" target="_blank" rel="noopener noreferrer">TCS Research, India</a>) and <a href="https://sites.google.com/site/smandalbiomed/home" target="_blank" rel="noopener noreferrer">Dr. Subhamoy Mandal</a>.
              I have also collaborated with <a href="https://iisc.ac.in/" target="_blank" rel="noopener noreferrer">IISc Bangalore</a> under the guidance of <a href="https://cds.iisc.ac.in/faculty/yalavarthy/" target="_blank" rel="noopener noreferrer">Prof. Phaneendra K. Yalavarthy</a>, with <a href="https://hms.harvard.edu/" target="_blank" rel="noopener noreferrer">Harvard Medical School</a> under the guidance of <a href="https://scholar.google.com/citations?user=SRdx2PwAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Dr. Bhaskara Chintada</a> and also with <a href="https://www.ku.ac.ae/" target="_blank" rel="noopener noreferrer">Khalifa University of Science and Technology</a> under the guidance of <a href="https://scholar.google.com/citations?user=TMpGqLEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Dr. Iyyakutti Iyappan Ganapathi</a>, <a href="https://scholar.google.com/citations?user=M6QUSTwAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Dr. Muhammad Owais</a> and <a href="https://scholar.google.com/citations?user=bCC3kdUAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Prof. Irfan Hussain</a>.
              In industry, I interned at <a href="https://www.ntwo.ai/" target="_blank" rel="noopener noreferrer">Neural Nurture</a> and worked at <a href="https://www.linkedin.com/company/parabola9/" target="_blank" rel="noopener noreferrer">Parabola9</a> & <a href="https://www.linkedin.com/company/coreai/" target="_blank" rel="noopener noreferrer">CoreAI</a>.
            </p>

            <p>
              <strong>Research highlights:</strong> a co-authored paper in <a href="https://doi.org/10.1016/j.media.2026.104340" target="_blank" rel="noopener noreferrer">Medical Image Analysis</a> (IF 14.0); three papers at MICCAI 2026, including a <a href="/lung-digital-twin/">main-conference paper</a> and first-author and co-first-author workshop papers (<a href="/ecg-free-echo/">ECG-free echo</a>, <a href="/cips-net/">CIPS-Net</a>); two first-author IEEE GCON 2026 papers; a sole-author <a href="https://arxiv.org/abs/2604.03349" target="_blank" rel="noopener noreferrer">YOLOv11 preprint</a> with 100+ citations; and a MICCAI 2026 Travel Grant (one of 15). See all <a href="/research/">publications</a>.
            </p>

            <p>
              I am broadly interested in medical imaging, computer vision, and multimodal learning, with a focus on vision-language models for healthcare. My goal is to develop robust and interpretable AI systems that integrate imaging and clinical knowledge to support diagnosis and improve patient outcomes.
            </p>

            <p>
              Graduating in May 2027, I am looking for <strong>AI Lead</strong>, <strong>Forward Deployed Engineer</strong> and <strong>AI Engineer</strong> roles in industry, and I am also open to <strong>PhD positions</strong> in medical imaging, computer vision and deep learning, as well as research collaborations. Please feel free to reach out about any opportunity.
            </p>
            <ResearchProfiles className="rp--home" />
            <h3 className="push-down-3"><span>News</span></h3>
            <div className="news-container">
              <ul id="news">
                <li style={{ "marginBottom": "5px" }}><strong>[Nov 2026]</strong> Joined <a href="https://www.jhu.edu/" target="_blank" rel="noopener noreferrer">Johns Hopkins University</a> as a Research Assistant in the BodyMaps program under <a href="https://www.zongweiz.com/" target="_blank" rel="noopener noreferrer">Prof. Zongwei Zhou</a>, working on sparse-view CT reconstruction.</li>

                <li style={{ "marginBottom": "5px" }}><strong>[Nov 2026]</strong> Our agentic tumour-board assistant <a href="https://vaidyx.tanuh.ai/" target="_blank" rel="noopener noreferrer"><strong>Vaidyx</strong></a> placed <strong>Top 3 of 1,400+ teams</strong> at the Health-a-thon 2026 Grand Finale (Cancer Care), Koita Foundation &amp; KCDH, IIT Bombay.</li>

                <li style={{ "marginBottom": "5px" }}><strong>[Oct 2026]</strong> Founded <a href="/products/#fidena">Fidena Imaging Pvt. Ltd.</a></li>

                <li style={{ "marginBottom": "5px" }}><strong>[Aug 2026]</strong> <a href="https://miccai.org/conference-awards/miccai-registration-and-travel-grants/" target="_blank" rel="noopener">MICCAI 2026 Travel Grant</a> awarded, one of 15 awarded.</li>

                <li style={{ "marginBottom": "5px" }}><strong>[Aug 2026]</strong> <a href="https://nikhil-rao20.github.io/cips-net/" target="_blank" rel="noopener">CIPS-Net</a> paper accepted at COMPAYL workshop at <a href="https://conferences.miccai.org/2026/en/" target="_blank" rel="noopener noreferrer">MICCAI 2026</a> conference. One year long experiments took a great turn into MICCAI.</li>

                <li style={{ "marginBottom": "5px" }}><strong>[July 2026]</strong> <a href="https://nikhil-rao20.github.io/ecg-free-echo/" target="_blank" rel="noopener">ECG-Free Echo</a> paper accepted at ASMUS workshop at <a href="https://conferences.miccai.org/2026/en/" target="_blank" rel="noopener noreferrer">MICCAI 2026</a> conference, from <a href="https://miccai.org/sig/sig-mus/" target="_blank" rel="noopener noreferrer">Special Interest Group - Medical UltraSound</a>.</li>

                <li style={{ "marginBottom": "5px" }}><strong>[June 2026]</strong> <a href="https://nikhil-rao20.github.io/lung-digital-twin/" target="_blank" rel="noopener">Lung Digital Twin</a> paper accepted at <a href="https://conferences.miccai.org/2026/en/" target="_blank" rel="noopener noreferrer">MICCAI 2026</a> main conference.</li>


                <li style={{ "marginBottom": "5px" }}><strong>[May 2026]</strong> Joined <a href="https://mbzuai.ac.ae/" target="_blank" rel="noopener noreferrer">MBZUAI</a>, Abu Dhabi, as a Research Assistant under <a href="https://mbzuai.ac.ae/academics/faculty-directory/yanding-zhao" target="_blank" rel="noopener noreferrer">Prof. Yanding Zhao</a>, working on agentic whole-slide pathology analysis and genome-duplication prediction from H&amp;E slides.</li>

                <li style={{ "marginBottom": "5px" }}><strong>[May 2026]</strong> Joined as Engineering Intern in the Renal Vertical at <a href="https://www.tanuh.ai/" target="_blank" rel="noopener noreferrer">TANUH AI CoE</a>, <a href="https://www.iisc.ac.in/" target="_blank" rel="noopener noreferrer">IISc Bangalore</a> under the guidance of <a href="https://cds.iisc.ac.in/faculty/yalavarthy/">Prof. Phaneendra K. Yalavarthy</a>. Going to work on awesome kidney ultrasound projects, including eGFR estimation from US images and KFRE recalibration for the Indian population with patient-specific care.</li>


                <li style={{ "marginBottom": "5px" }}><strong>[May 2026]</strong> We won <a href="https://nha.gov.in/hackathon#:~:text=Nikhileswara%20Rao%20Sulake" target="_blank" rel="noopener">2nd Place (National)</a> at the <a href="https://nha.gov.in/hackathon" target="_blank" rel="noopener">AB PM-JAY Auto-Adjudication Hackathon</a> 2026 conducted by NHA and IISc Bangalore with IndiaAI for our solution on document forgery detection.</li>


                <li style={{ "marginBottom": "5px" }}><strong>[Mar 2026]</strong> Two papers accepted at the IEEE Guwahati Subsection Conference (GCON) Conference 2026 presenting at IIT Guwahati, India. (<a href="https://ieeexplore.ieee.org/document/11648858" target="_blank" rel="noopener">[Paper1: Uncertainty Quantification]</a>, <a href="https://ieeexplore.ieee.org/document/11648417" target="_blank" rel="noopener">[Paper2: Multiphase MRI Segmentation]</a>)</li>

                <li style={{ "marginBottom": "5px" }}>
                  <strong>[Feb 2026]</strong> 5th place of 68 teams at the <a href="https://www.sciencedirect.com/science/article/pii/S1361841526004093" target="_blank" rel="noopener">CXR-LT 2026 Challenge</a> on Long-Tailed Chest X-ray Classification Benchmark at ISBI 2026.
                </li>

                <li style={{ "marginBottom": "5px" }}>
                  <strong>[Feb 2026]</strong> Presented our work on Lung Digital Twin from Digital Wearables at India AI Summit 2026, New Delhi, India.
                </li>

                <li style={{ "marginBottom": "5px" }}>
                  <strong>[Jan 2026]</strong> Released the preprint "<a href="https://arxiv.org/abs/2604.03349" target="_blank" rel="noopener noreferrer">YOLOv11 Demystified: A Practical Guide to High-Performance Object Detection</a>", now with 100+ citations.
                </li>

                <li style={{ "marginBottom": "5px" }}>
                  <strong>[Nov 2025]</strong> Top 5 Finalists at the Smart India Hackathon (SIH) 2025 on a disaster management project using drones and computer vision.
                </li>

                <li style={{ "marginBottom": "5px" }}>
                  <strong>[Nov 2025]</strong> Finalist (Top 10, Track 1) at the IEEE EMBS BHI 2025 Data Challenge for depression analysis with our framework "<a href="https://github.com/Nikhil-Rao20/MINDER" target="_blank" rel="noopener">MINDER</a>".
                </li>

              </ul>
            </div>




            <h3 className="push-down-3"><span>Education</span></h3>
            <ul id="education">
              <li>
                B.Tech in Computer Science and Engineering (Aug 2023 – May 2027)<br />
                <span className="university"><em>Rajiv Gandhi University of Knowledge Technologies, Nuzvid, Vijayawada, Andhra Pradesh, India</em></span>
                <br />
                <span className="university"><em>CGPA: 8.96/10</em></span>
              </li>
              <li>
                Pre-University Course (Dec 2021 – Aug 2023)<br />
                <span className="university"><em>Rajiv Gandhi University of Knowledge Technologies, Nuzvid, Vijayawada, Andhra Pradesh, India</em></span>
                <br />
                <span className="university"><em>CGPA: 9.88/10</em></span>
              </li>
              <li>
                DIAT Certified Artificial Intelligence Professional, Online Training and Certification Course on AI &amp; ML (June – Oct 2023)<br />
                <span className="university"><em>Defence Research and Development Organisation (DRDO) & Defence Institute of Advanced Technology (DIAT), Pune</em></span>
                <br />
                <span className="university"><em>Grade: 9.2/10</em></span>
              </li>
            </ul>


          </div>
        </div>

      </div>

      {/*  Back-to-top button  */}



      {/*  footer include  */}


      {/*  jQuery  */}


      {/*  Bootstrap JS Library  */}


      {/*  html file include script | used for navbar and footer  */}



      {/*  Local scripts  */}





    </>
  );
}
