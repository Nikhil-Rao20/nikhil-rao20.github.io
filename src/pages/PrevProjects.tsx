import '../styles/pages/prev-projects.css';
import { useTabFilter } from '../hooks/useTabFilter';

export function PrevProjects() {
  useTabFilter('.project-tab', '.project-card', 'research');
  return (
    <>
      
  
  <div className="spacer-div-3 hidden-xs hidden-xs"></div>

  <div id="main-container" className="container">

    <div className="row">
        <div className="col-sm-12">

          <h1>Projects & Works</h1>

          <p>Explore my research projects, literature reviews, and more.</p>

        </div>
    </div>

  </div>
  
  <div className="project-tabs">
    <button className="project-tab active" data-tab="research">Research Projects</button>
    <button className="project-tab" data-tab="development">Development Projects</button>
  </div>
  
  <div className="projects-grid">

    <div className="project-card" data-category="research">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/casuality.png" alt="Diagram of a Causality-Aware CNN that builds a causality map of conditional probabilities between feature maps" />
      <div className="project-title">Brain MRI PPT Analysis</div>
      <div className="project-summary">Research on Brain MRI Physics</div>
    </div>

    <div className="project-card" data-category="research">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/yolobackbone.png" alt="Architecture diagrams compared in Backbones of YOLO: a Darknet-53 CNN backbone, a Vision Mamba encoder and a hybrid convolution-Transformer backbone" />
      <div className="project-title">Backbones of YOLO</div>
      <div className="project-summary">Comparative analysis of enhanced YOLOv8 with CNN, Transformer and Mamba-based backbones
        </div>
    </div>

    <div className="project-card" data-category="research">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/casuality.png" alt="Diagram of a Causality-Aware CNN: convolution feature maps are turned into a causality map of conditional probabilities between features, with a worked example" />
      <div className="project-title">Causality Analysis</div>
      <div className="project-summary">Research on causal inference methods for understanding relationships in complex datasets.</div>
    </div>
    
    <div className="project-card" data-category="research">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/dgyolo.png" alt="DG-YOLO architecture: underwater images in seven augmented domains feed a YOLO backbone, with a YOLO detector and a domain-invariant module using gradient reversal" />
      <div className="project-title">DG-YOLO</div>
      <div className="project-summary">Domain generalization approach for YOLO object detection in varying environments.</div>
    </div>

    <div className="project-card" data-category="research">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/thyroid.jpg" alt="Grayscale ultrasound scan of the thyroid gland in transverse view, labelled LT TRANS THYROID MID/INF, used for thyroid disease detection" />
      <div className="project-title">Thyroid Disease Detection</div>
      <div className="project-summary">Medical image analysis system for early detection of thyroid disorders.</div>
    </div>
    

    <div className="project-card" data-category="development">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/cardiolens.gif" alt="Screen recording of the CardioLens web app: an echocardiogram video upload area and demo cases from normal heart function to severe dysfunction" />
      <div className="project-title">CardioLens</div>
      <div className="project-summary">Left-ventricle segmentation and ejection-fraction (LVEF) estimation from echocardiography.</div>
    </div>

    <div className="project-card" data-category="development">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/staws.gif" alt="Screen recording of the STAWS web app: a 'Welcome to STAWS' page for monitoring traffic cameras with real-time captions, plus a mobile view and chatbot panel" />
      <div className="project-title">STAWS</div>
      <div className="project-summary">Traffic AI Powered</div>
    </div>

    <div className="project-card" data-category="development">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/swetcha.gif" alt="SWETCHA demo: pose-estimation skeleton drawn over a worker in a warehouse, with the on-screen prediction label 'Harassment'" />
      <div className="project-title">SWETCHA</div>
      <div className="project-summary">NCC</div>
    </div>

    <div className="project-card" data-category="development">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/handsign.png" alt="Hand sign recognition demo: a person raises one hand to the webcam, the hand landmarks are tracked in a box, and the sign is read as the letter A" />
      <div className="project-title">Hand Sign Recognition</div>
      <div className="project-summary">Real-time hand gesture recognition system using computer vision and machine learning.</div>
    </div>

    <div className="project-card" data-category="development">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/zoya-working.JPG" alt="Three students with ZOYA, a talking robot built on a mannequin in a pink saree with a small screen, next to a sign reading 'AI ZOYA The Talk Bot'" />
      <div className="project-title">ZOYA</div>
      <div className="project-summary">Talking Robot</div>
    </div>

    <div className="project-card" data-category="development">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/ai-cal.png" alt="AI Calculator demo: a hand-drawn physics problem with a distance of 33.4 km and 'time = ?' on a black digital canvas, with the presenter on webcam" />
      <div className="project-title">AI Calculator</div>
      <div className="project-summary">An intelligent calculator that uses machine learning to predict and suggest mathematical operations.</div>
    </div>

    
    
    
    

  
  
  
  
  
  
  
  
  
</div>
    </>
  );
}
