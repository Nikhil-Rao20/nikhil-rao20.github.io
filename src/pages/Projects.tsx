import '../styles/pages/projects.css';

export function Projects() {
  return (
    <>
      
  
  <div className="spacer-div-3 hidden-xs hidden-xs"></div>


  {/*  Main content  */}
  <div id="main-container" className="container">

    <div className="row">
      <div className="col-sm-12">
        <h1>Projects & Works</h1>
        <p>Explore research projects, applied AI systems, and engineering work across medical imaging, multimodal learning, object detection, document intelligence, and remote sensing.</p>
        <p>
          Featured project pages include <a href="/articles/sih-drone.html">DRISTI</a>, <a href="/articles/multi-backbone-yolo.html">Backbones of YOLO</a>, <a href="/articles/cardiolens.html">CardioLens</a>, <a href="/articles/umbra-unet.html">Umbra UNet</a>, and <a href="/articles/doc2data.html">Doc2Data</a>.
        </p>
      </div>
    </div>

    {/*  Research Projects Section  */}
    <div className="project-category">
      <h3 className="push-down-4"><span>Research Projects</span></h3>



      <div className="project-item">
        <div className="project-image">
          <a href="/articles/multi-backbone-yolo.html" target="_blank"><img loading="lazy" decoding="async" width="1278" height="618" src="/assets/img/projects/yolobackbone.png" alt="Architecture diagrams compared in Backbones of YOLO: a Darknet-53 CNN backbone, a Vision Mamba encoder and a hybrid convolution-Transformer backbone" /></a>
        </div>
        <div className="project-content">
          <h4 className="project-title"><a href="/articles/multi-backbone-yolo.html" target="_blank">Backbones of YOLO: A Comprehensive Analysis</a></h4>
          <p className="project-summary">Comparative analysis enhancing YOLOv8 with modern CNN, Transformer, and Mamba-based backbones to evaluate performance trade-offs in object detection. This research provides insights into the effectiveness of different architectural choices in computer vision models.</p>
          <div className="project-tags">
            <span className="project-tag">Computer Vision</span>
            <span className="project-tag">YOLO</span>
            <span className="project-tag">Transformers</span>
            <span className="project-tag">CNN</span>
          </div>
          <a href="/articles/multi-backbone-yolo.html" className="project-link" target="_blank">View Analysis &rarr;</a>
        </div>
      </div>

      <div className="project-item">
        <div className="project-image" style={{"backgroundColor":"#000000"}}>
          <a href="/articles/thyroid.html" target="_blank"><img loading="lazy" decoding="async" width="1054" height="802" src="/assets/img/projects/thyroid.jpg" alt="Grayscale ultrasound scan of the thyroid gland in transverse view, labelled LT TRANS THYROID MID/INF, the type of image used for thyroid disease detection" /></a>
        </div>
        <div className="project-content">
          <h4 className="project-title"><a href="/articles/thyroid.html" target="_blank">Thyroid Disease Detection using Medical Imaging</a></h4>
          <p className="project-summary">A medical image analysis system leveraging computer vision for the accurate and early detection of thyroid disorders from ultrasound scans. This project demonstrates the application of deep learning in medical diagnosis and healthcare.</p>
          <div className="project-tags">
            <span className="project-tag">Medical Imaging</span>
            <span className="project-tag">Computer Vision</span>
            <span className="project-tag">Healthcare AI</span>
            <span className="project-tag">Ultrasound</span>
          </div>
          <a href="/articles/thyroid.html" className="project-link" target="_blank">View Research Details &rarr;</a>
        </div>
      </div>

      <div className="project-item">
        <div className="project-image">
          <a href="/articles/causality.html" target="_blank"><img loading="lazy" decoding="async" width="819" height="595" src="/assets/img/projects/causality.png" alt="Diagram of a Causality-Aware CNN: convolution feature maps are turned into a causality map of conditional probabilities between features, with a worked example" /></a>
        </div>
        <div className="project-content">
          <h4 className="project-title"><a href="/articles/causality.html" target="_blank">Causality Analysis in Complex Datasets</a></h4>
          <p className="project-summary">Applied research on causal inference methods to discover and understand hidden relationships within complex, high-dimensional datasets. This work contributes to the field of causal machine learning and interpretable AI.</p>
          <div className="project-tags">
            <span className="project-tag">Causal Inference</span>
            <span className="project-tag">Machine Learning</span>
            <span className="project-tag">Interpretable AI</span>
            <span className="project-tag">Data Science</span>
          </div>
          <a href="/articles/causality.html" className="project-link" target="_blank">View Research Details &rarr;</a>
        </div>
      </div>

      <div className="project-item">
        <div className="project-image">
          <a href="/articles/multitask-echo.html" target="_blank"><img loading="lazy" decoding="async" width="1400" height="706" src="/assets/img/projects/multitask_echo.png" alt="Flowchart of the echocardiography multitask study: 2D segmentation ensemble on EchoNet-Dynamic, synthetic 3D volumes, a 3D multitask network, and tests on MITEA 3D data" /></a>
        </div>
        <div className="project-content">
          <h4 className="project-title"><a href="/articles/multitask-echo.html" target="_blank">Multi tasking in Echocardiography</a></h4>
          <p className="project-summary">Applied research on Multitasking Echocardiography.</p>
          <div className="project-tags">
            <span className="project-tag">Medical Imaging</span>
            <span className="project-tag">Echocardiography</span>
            <span className="project-tag">Multi-task Learning</span>
            <span className="project-tag">Deep Learning</span>
          </div>
          <a href="/articles/multitask-echo.html" className="project-link" target="_blank">View Research Details &rarr;</a>
        </div>
      </div>

      <div className="project-item">
        <div className="project-image">
          <a href="/articles/multitask-oct.html" target="_blank"><img loading="lazy" decoding="async" width="1200" height="668" src="/assets/img/projects/multitask-oct/hds-unet.png" alt="HDS-UNet architecture: a shared U-Net encoder and bottleneck whose last two decoder stages split into a denoising branch that outputs a cleaned OCT B-scan and a segmentation branch that outputs a retinal layer map" /></a>
        </div>
        <div className="project-content">
          <h4 className="project-title"><a href="/articles/multitask-oct.html" target="_blank">Where to Branch? Multi-Task U-Nets for Retinal OCT and OCTA</a></h4>
          <p className="project-summary">Research collaboration with Dr. Bhaskara Chintada (Harvard Medical School &amp; MGH) on single networks that denoise and segment retinal OCT and OCTA images. Three U-Nets that differ only in where the decoder splits, tested on NR206, OCTA-500 and ROSE-1, show that segmentation tolerates sharing while denoising needs its own layers; a half-decoder split comes within 0.5 dB of a dedicated denoiser for 2.3% more parameters.</p>
          <div className="project-tags">
            <span className="project-tag">Medical Imaging</span>
            <span className="project-tag">OCT / OCTA</span>
            <span className="project-tag">Multi-task Learning</span>
            <span className="project-tag">Denoising</span>
            <span className="project-tag">Segmentation</span>
          </div>
          <a href="/articles/multitask-oct.html" className="project-link" target="_blank">View Research Details &rarr;</a>
        </div>
      </div>

      <div className="project-item">
        <div className="project-image">
          <a href="/articles/umbra-unet.html" target="_blank"><img loading="lazy" decoding="async" width="1402" height="637" src="/assets/img/projects/umbranet.png" alt="Umbra UNet architecture: an aerial image of an airport passes through Umbra Conv encoder blocks and Umbra DSD decoder blocks to a colour-coded segmentation map" /></a>
        </div>
        <div className="project-content">
          <h4 className="project-title"><a href="/articles/umbra-unet.html" target="_blank">Umbra UNet: Remote Sensing Image Segmentation</a></h4>
          <p className="project-summary">This project focuses on developing a novel UNet architecture tailored for remote sensing image segmentation tasks, enhancing the accuracy and efficiency of land cover classification.</p>
          <div className="project-tags">
            <span className="project-tag">Remote Sensing</span>
            <span className="project-tag">Segmentation</span>
            <span className="project-tag">Computer Vision</span>
            <span className="project-tag">Deep Learning</span>
          </div>
          <a href="/articles/umbra-unet.html" className="project-link" target="_blank">View Research Details &rarr;</a>
        </div>
      </div>


    </div>

    {/*  Development Projects Section  */}
    <div className="project-category">
      <h3 className="push-down-4"><span>Development Projects</span></h3>
      
      <div className="project-item">
        <div className="project-image">
          <a href="/articles/sih-drone.html" target="_blank"><img loading="lazy" decoding="async" width="1400" height="576" src="/assets/img/projects/dristi/drone.png" alt="The DRISTI quadcopter drone in flight, with its electronics, camera and a red FRAGILE-taped payload box mounted under the frame" /></a>
        </div>
        <div className="project-content">
          <h4 className="project-title"><a href="/articles/sih-drone.html" target="_blank">DRISTI: Autonomous Disaster-Response Drone System</a></h4>
          <p className="project-summary">An end-to-end autonomous UAV system for survivor detection and medical supply delivery in disaster-affected regions. Built on HolyBro X500 V2 with ArduPilot and on-device Leaf YOLO inference, featuring a novel motorized cable-lowering delivery mechanism. Top 5 Finalists &mdash; Smart India Hackathon 2025.</p>
          <div className="project-tags">
            <span className="project-tag">Autonomous UAV</span>
            <span className="project-tag">Disaster Response</span>
            <span className="project-tag">Edge AI</span>
            <span className="project-tag">Robotics</span>
          </div>
          <a href="/articles/sih-drone.html" className="project-link" target="_blank">View Project Details &rarr;</a>
        </div>
      </div>

      <div className="project-item">
        <div className="project-image">
          <a href="/articles/cardiolens.html" target="_blank"><img loading="lazy" decoding="async" width="928" height="351" src="/assets/img/projects/cardiolens_arch.png" alt="CardioLens architecture: EchoNet videos train an Intel DPT Large segmentation model and an R(2+1)D ejection fraction model, with results shown in a web interface" /></a>
        </div>
        <div className="project-content">
          <h4 className="project-title"><a href="/articles/cardiolens.html" target="_blank">CardioLens: LVEF Analysis from Echocardiography</a></h4>
          <p className="project-summary">A deep learning framework that segments the left ventricle in echocardiogram videos and estimates the left ventricular ejection fraction (LVEF), optimised with the Intel AI software stack for faster inference on standard CPUs.</p>
          <div className="project-tags">
            <span className="project-tag">Medical AI</span>
            <span className="project-tag">Computer Vision</span>
            <span className="project-tag">Healthcare</span>
            <span className="project-tag">Deep Learning</span>
          </div>
          <a href="/articles/cardiolens.html" className="project-link" target="_blank">View Project Details &rarr;</a>
        </div>
      </div>

      <div className="project-item">
        <div className="project-image">
          <a href="/articles/doc2data.html" target="_blank"><img loading="lazy" decoding="async" width="4160" height="2773" src="https://github.com/Nikhil-Rao20/TripleD-AI4AP-Police_Doc2Data/blob/main/pics/2.jpg?raw=true" alt="Doc2Data team receiving the Rs 75,000 first-prize cheque for placing Top 1 at the AI 4 Andhra Police Hackathon from police officers and officials on stage" /></a>
        </div>
        <div className="project-content">
          <h4 className="project-title"><a href="/articles/doc2data.html" target="_blank">Doc2Data: Towards Digitization of AP Police Handwritten Documents</a></h4>
          <p className="project-summary">An information-extraction system that converts unstructured, handwritten multilingual documents into structured data, with a user and admin web interface. Top 1 at the AI 4 Andhra Police Hackathon.</p>
          <div className="project-tags">
            <span className="project-tag">Medical AI</span>
            <span className="project-tag">Computer Vision</span>
            <span className="project-tag">Healthcare</span>
            <span className="project-tag">Deep Learning</span>
          </div>
          <a href="/articles/doc2data.html" className="project-link" target="_blank">View Project Details &rarr;</a>
        </div>
      </div>


      <div className="project-item">
        <div className="project-image" style={{"backgroundColor":"#000000"}}>
          <a href="/articles/staws.html" target="_blank"><img loading="lazy" decoding="async" width="640" height="480" src="/assets/img/projects/staws.gif" alt="Screen recording of the STAWS web app: a 'Welcome to STAWS' page for monitoring traffic cameras with real-time captions, plus a mobile view and chatbot panel" /></a>
        </div>
        <div className="project-content">
          <h4 className="project-title"><a href="/articles/staws.html" target="_blank">STAWS: Smart Traffic Analysis System</a></h4>
          <p className="project-summary">An AI-powered traffic analysis system that uses computer vision and machine learning to monitor and analyze traffic patterns, providing intelligent insights for urban planning and traffic management.</p>
          <div className="project-tags">
            <span className="project-tag">Computer Vision</span>
            <span className="project-tag">Traffic Analysis</span>
            <span className="project-tag">Urban Planning</span>
            <span className="project-tag">AI Systems</span>
          </div>
          <a href="/articles/staws.html" className="project-link" target="_blank">View Project Details &rarr;</a>
        </div>
      </div>

      <div className="project-item">
        <div className="project-image" style={{"backgroundColor":"#85A19F"}}>
          <a href="/articles/zoya.html" target="_blank"><img loading="lazy" decoding="async" width="1600" height="1066" src="/assets/img/projects/zoya-working.jpg" alt="Three students with ZOYA, a talking robot built on a mannequin in a pink saree with a small screen, next to a sign reading 'AI ZOYA The Talk Bot'" /></a>
        </div>
        <div className="project-content">
          <h4 className="project-title"><a href="/articles/zoya.html" target="_blank">ZOYA: Interactive Talking Robot</a></h4>
          <p className="project-summary">An interactive talking robot that combines robotics, natural language processing, and human-robot interaction technologies to create an engaging conversational AI experience.</p>
          <div className="project-tags">
            <span className="project-tag">Robotics</span>
            <span className="project-tag">NLP</span>
            <span className="project-tag">Human-Robot Interaction</span>
            <span className="project-tag">AI</span>
          </div>
          <a href="/articles/zoya.html" className="project-link" target="_blank">View Project Details &rarr;</a>
        </div>
      </div>

      <div className="project-item">
        <div className="project-image" style={{"backgroundColor":"#000000"}}>
          <a href="/articles/ai-calc.html" target="_blank"><img loading="lazy" decoding="async" width="1036" height="777" src="/assets/img/projects/ai-cal.png" alt="AI Calculator demo: a hand-drawn physics problem with a distance of 33.4 km and 'time = ?' on a black digital canvas, with the presenter on webcam" /></a>
        </div>
        <div className="project-content">
          <h4 className="project-title"><a href="/articles/ai-calc.html" target="_blank">AI Calculator: Intelligent Mathematical Assistant</a></h4>
          <p className="project-summary">An intelligent calculator that uses machine learning to predict and suggest mathematical operations, making complex calculations more intuitive and efficient for users.</p>
          <div className="project-tags">
            <span className="project-tag">Machine Learning</span>
            <span className="project-tag">Mathematical Computing</span>
            <span className="project-tag">User Interface</span>
            <span className="project-tag">AI Assistant</span>
          </div>
          <a href="/articles/ai-calc.html" className="project-link" target="_blank">View Project Details &rarr;</a>
        </div>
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
