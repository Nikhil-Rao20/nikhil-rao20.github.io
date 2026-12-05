export function PrevProjects() {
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
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/casuality.png" alt="Causality Analysis" />
      <div className="project-title">Brain MRI PPT Analysis</div>
      <div className="project-summary">Research on Brain MRI Physics</div>
    </div>

    <div className="project-card" data-category="research">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/yolobackbone.png" alt="Backbones of YOLO: comparison of CNN, Transformer and Mamba backbones" />
      <div className="project-title">Backbones of YOLO</div>
      <div className="project-summary">Comparative analysis of enhanced YOLOv8 with CNN, Transformer and Mamba-based backbones
        </div>
    </div>

    <div className="project-card" data-category="research">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/casuality.png" alt="Causality Analysis" />
      <div className="project-title">Causality Analysis</div>
      <div className="project-summary">Research on causal inference methods for understanding relationships in complex datasets.</div>
    </div>
    
    <div className="project-card" data-category="research">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/dgyolo.png" alt="DG-YOLO" />
      <div className="project-title">DG-YOLO</div>
      <div className="project-summary">Domain generalization approach for YOLO object detection in varying environments.</div>
    </div>

    <div className="project-card" data-category="research">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/thyroid.jpg" alt="Thyroid Detection" />
      <div className="project-title">Thyroid Disease Detection</div>
      <div className="project-summary">Medical image analysis system for early detection of thyroid disorders.</div>
    </div>
    

    <div className="project-card" data-category="development">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/cardiolens.gif" alt="CardioLens automated cardiac analysis demo" />
      <div className="project-title">CardioLens</div>
      <div className="project-summary">Left-ventricle segmentation and ejection-fraction (LVEF) estimation from echocardiography.</div>
    </div>

    <div className="project-card" data-category="development">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/staws.gif" alt="STAWS AI traffic monitoring demo" />
      <div className="project-title">STAWS</div>
      <div className="project-summary">Traffic AI Powered</div>
    </div>

    <div className="project-card" data-category="development">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/swetcha.gif" alt="SWETCHA project demo" />
      <div className="project-title">SWETCHA</div>
      <div className="project-summary">NCC</div>
    </div>

    <div className="project-card" data-category="development">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/handsign.png" alt="Hand Sign Recognition" />
      <div className="project-title">Hand Sign Recognition</div>
      <div className="project-summary">Real-time hand gesture recognition system using computer vision and machine learning.</div>
    </div>

    <div className="project-card" data-category="development">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/zoya-working.JPG" alt="ZOYA AI humanoid student counsellor robot" />
      <div className="project-title">ZOYA</div>
      <div className="project-summary">Talking Robot</div>
    </div>

    <div className="project-card" data-category="development">
      <img loading="lazy" decoding="async" className="project-thumb" src="/assets/img/projects/ai-cal.png" alt="AI Calculator" />
      <div className="project-title">AI Calculator</div>
      <div className="project-summary">An intelligent calculator that uses machine learning to predict and suggest mathematical operations.</div>
    </div>

    
    
    
    

  
  
  
  
  
  
  
  
  
</div>
    </>
  );
}
