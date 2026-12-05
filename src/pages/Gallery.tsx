import '../styles/pages/gallery.css';
import { useTabFilter } from '../hooks/useTabFilter';

export function Gallery() {
  useTabFilter('.gallery-tab', '.gallery-item', 'research');
  return (
    <>
      
  

  <div className="spacer-div-3 hidden-xs hidden-xs"></div>

  {/*  Main content     */}
  <div id="main-container" className="container">

    <div className="row">
        <div className="col-sm-12">

          <h1>Photo Gallery</h1>

          <p>Explore my research, achievements, and travel adventures</p>

        </div>
    </div>

  </div>
  <div className="gallery-tabs">
    <button className="gallery-tab active" data-tab="research">Research</button>
    <button className="gallery-tab" data-tab="achievements">Achievements</button>
    <button className="gallery-tab" data-tab="travelling">Travelling</button>
  </div>
  <div className="masonry-gallery" id="gallery">
    {/*  Research Photos  */}
    <div className="gallery-item" data-category="research">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/gallery/profile_main_pic.jpg" alt="Young man in sunglasses and a patterned shirt sitting at a table in a busy food court" />
      <div className="gallery-caption">Working on deep learning models in the lab</div>
    </div>
    <div className="gallery-item" data-category="research">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/gallery/profile_main_pic.jpg" alt="Young man in sunglasses and a patterned shirt sitting at a table in a busy food court" />
      <div className="gallery-caption">A relaxed moment at the food court</div>
    </div>

    {/*  Achievements Photos  */}
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/drdo-1.png" alt="DIAT (DRDO) certificate naming Nikhileswara Rao Sulake a DIAT Certified Artificial Intelligence Professional after the Online Training and Certification Course (OTCC) on AI & ML, DRDO / DIAT Pune, June to October 2023" />
      <div className="gallery-caption">DIAT Certified Artificial Intelligence Professional (DRDO / DIAT Pune, June – Oct 2023)</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/drdo-3.png" alt="DIAT email saying the committee enrolled the applicant in the DIAT Online Training and Certification Course (OTCC) on AI & ML as a special case, given his technical skills at a young age" />
      <div className="gallery-caption">DIAT OTCC on AI & ML: enrolment as a special case</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/intel-1.jpg" alt="Two participants standing either side of the Intel AI Hackathon Grand Finale banner at IEEE INDICON 2024, IIT Kharagpur" />
      <div className="gallery-caption">Intel AI Hackathon Participation</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/intel-2.jpg" alt="Five people with event lanyards posing in front of IEEE INDICON 2024 and Intel AI Hackathon banners" />
      <div className="gallery-caption">Intel AI Competition Achievement</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/intel-3.jpg" alt="IEEE INDICON 2024 certificate to Nikhileswara Rao Sulake for winning 2nd Runner-Up in the Intel AI Hackathon at IIT Kharagpur, 21 December 2024" />
      <div className="gallery-caption">2nd Runner-Up, Intel AI Hackathon, IEEE INDICON 2024</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/intel-6.jpg" alt="View from behind a laptop in a lecture hall at the Intel AI Hackathon, with judges near two projector screens and an INDICON 2024 banner" />
      <div className="gallery-caption">Intel AI Recognition Award</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/maic-1.jpg" alt="Selfie of two young men in a room with a desktop computer whose case has glowing RGB fans" />
      <div className="gallery-caption">MAIC Competition Success</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/maic-3.png" alt="Multimodal AI4TB Challenge (MAIC), Seoul National University Hospital (SNUH), leaderboard showing team InnovateMed (Nikhileswara Rao Sulake and Sai Manikanta Eswar Machara) in 22nd place with a score of 0.3055" />
      <div className="gallery-caption">Top 22, Multimodal AI4TB Challenge (MAIC), SNUH</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/ncc-3.jpg" alt="Group photo outside a university building: students seated in front, with army officers, NCC cadets in uniform and staff standing behind" />
      <div className="gallery-caption">NCC Training Achievement</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/ncc-4.jpg" alt="Students presenting slides on existing systems in a conference room to army officers and NCC cadets seated around a large table" />
      <div className="gallery-caption">NCC Certification</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/parabola-1.jpg" alt="Four smiling students in a classroom holding a prize envelope together after the Parabola competition" />
      <div className="gallery-caption">Parabola Competition Success</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/police-1.jpg" alt="Press photographers capture a team receiving the first-prize cheque on stage after placing Top 1 at the AI 4 Andhra Police Hackathon" />
      <div className="gallery-caption">Police Department Recognition</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/police-2.jpg" alt="Team holding a large Rs 75,000 first-prize cheque (Top 1) with officials and a police officer at the AI 4 Andhra Police Hackathon" />
      <div className="gallery-caption">Police Achievement Certificate</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/police-3.jpg" alt="Three hackathon participants in team T-shirts and lanyards posing outdoors with two uniformed Andhra Pradesh police officers" />
      <div className="gallery-caption">Police Department Award</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/scientia-2.jpg" alt="Group of seven students with event ID cards posing with a runner-up trophy from the Scientia competition" />
      <div className="gallery-caption">Scientia Competition Success</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/blog.png" alt="Data Science Blogathon 49 winners page listing Nikhileswara Rao first in the Views category for 'A Comprehensive Guide to YOLOv11 Object Detection'" />
      <div className="gallery-caption">Blog Writing Achievement</div>
    </div>
    <div className="gallery-item" data-category="achievements">
      <img loading="lazy" decoding="async" className="gallery-img" src="/assets/img/achievements/zoya-1.jpg" alt="Students receiving a certificate on stage with faculty at an RGUKT Nuzvid tech fest, with purple balloons and a large Tz logo" />
      <div className="gallery-caption">Zoya Project Achievement</div>
    </div>

    {/*  Travelling Photos  */}
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1600" height="1066" src="/assets/img/travel/araku.jpg" alt="Young man standing at night beside a lit 'I love ARAKU' sign in Araku Valley" />
      <div className="gallery-caption">Araku Valley - Scenic Beauty</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1600" height="2844" src="/assets/img/travel/araku_2.jpg" alt="Young man taking a photo with a Canon EOS 70D on a grassy hilltop in Araku Valley, with misty hills and other visitors behind" />
      <div className="gallery-caption">Araku Valley - Panoramic View</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1600" height="900" src="/assets/img/travel/araku_3.jpg" alt="Young man in a hat with arms spread on a rocky hilltop above a misty green valley and mountains in Araku" />
      <div className="gallery-caption">Araku Valley - Mountain Landscape</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1600" height="1200" src="/assets/img/travel/araku_4.jpg" alt="Young man smiling as he leans out of a bus window on a tree-lined road near a toll gate, his reflection in the bus side" />
      <div className="gallery-caption">Araku Valley - Natural Scenery</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1600" height="2322" src="/assets/img/travel/bang.jpg" alt="Young man in sunglasses and a printed shirt posing against the wall inside a Bangalore metro train coach" />
      <div className="gallery-caption">Bangalore - Garden City</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1197" height="1600" src="/assets/img/travel/bhavani_islands.jpg" alt="Young man standing on the spiral staircase of a raised wooden tree house among trees at Bhavani Island" />
      <div className="gallery-caption">Bhavani Islands - River Beauty</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="891" height="1172" src="/assets/img/travel/bza.jpg" alt="Young man in a lilac polo shirt sipping tea from a glass at a roadside tea stall at night in Vijayawada" />
      <div className="gallery-caption">Vijayawada - City View</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1000" height="1326" src="/assets/img/travel/charminar.jpg" alt="Young man standing in a busy square in front of the Charminar in Hyderabad, with scaffolding on one minaret" />
      <div className="gallery-caption">Charminar - Hyderabad Icon</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1197" height="1600" src="/assets/img/travel/chidambaram.jpg" alt="Young man standing barefoot on the stone-paved courtyard of the Chidambaram temple, with carved stone walls behind" />
      <div className="gallery-caption">Chidambaram Temple - Ancient Architecture</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1000" height="1336" src="/assets/img/travel/cmr_hyd.jpg" alt="Young man with a backpack standing in front of the entrance arch of CMR Institute of Medical Sciences and CMR Hospital, Hyderabad" />
      <div className="gallery-caption">CMR Hyderabad - Campus View</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="899" height="1599" src="/assets/img/travel/guitar.jpg" alt="Young man playing an acoustic guitar while leaning against a classroom whiteboard" />
      <div className="gallery-caption">Guitar Performance - Musical Journey</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1000" height="1000" src="/assets/img/travel/hyd_army_unit.jpg" alt="Young man in a striped shirt with a backpack on his shoulder, standing beside a sports court on the grounds of an army unit in Hyderabad" />
      <div className="gallery-caption">Hyderabad Army Unit - Military Visit</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="900" height="1600" src="/assets/img/travel/hyder_army_unit.jpg" alt="Full-length photo of a young man with a backpack near a volleyball court on the grounds of an army unit in Hyderabad" />
      <div className="gallery-caption">Hyderabad Army Unit - Training Ground</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1600" height="2844" src="/assets/img/travel/iisc_2.jpg" alt="Young man sitting on a stone railing in front of the clock tower of the main building at IISc Bangalore" />
      <div className="gallery-caption">IISc Bangalore - Premier Institute</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="720" height="960" src="/assets/img/travel/iitkgp.jpg" alt="Two participants beside the Intel AI Hackathon Grand Finale banner at IEEE INDICON 2024, IIT Kharagpur" />
      <div className="gallery-caption">IIT Kharagpur - Campus Visit</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1280" height="576" src="/assets/img/travel/intel_ai_hackathon.jpg" alt="Five people with event lanyards in front of IEEE INDICON 2024 and Intel AI Hackathon banners at IIT Kharagpur" />
      <div className="gallery-caption">Intel AI Hackathon - Competition</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1197" height="1600" src="/assets/img/travel/kali_mata.jpg" alt="Young man standing barefoot in a busy lane of shops selling offerings near the Kali temple, under a 'Ma Durga Bhander' sign" />
      <div className="gallery-caption">Kali Mata Temple - Spiritual Visit</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1197" height="1600" src="/assets/img/travel/kharagpur.jpg" alt="Young man sitting on a yellow bench in a misty lane of shops at night in Kharagpur" />
      <div className="gallery-caption">Kharagpur - City Exploration</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="900" height="1317" src="/assets/img/travel/krishna_dam.jpg" alt="Young man leaning on a railing beside wide river water with hills and a city skyline behind, at the Krishna river" />
      <div className="gallery-caption">Krishna Dam - Engineering Marvel</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1600" height="720" src="/assets/img/travel/meet_with_gc_indian_army.jpg" alt="Group photo outside a university building: students seated in front, with army officers, NCC cadets in uniform and staff standing behind" />
      <div className="gallery-caption">Meeting with GC Indian Army - Military Interaction</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="900" height="1600" src="/assets/img/travel/orissa.jpg" alt="Young man smiling on a railway platform in front of a red train coach during a trip to Odisha" />
      <div className="gallery-caption">Odisha - State Visit</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1600" height="1200" src="/assets/img/travel/rajamundry.jpg" alt="Long steel railway bridge on stone piers crossing the Godavari river at Rajahmundry under dark clouds, with people bathing in the river" />
      <div className="gallery-caption">Rajahmundry - Cultural Heritage</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1599" height="1600" src="/assets/img/travel/sklm_aitam.jpg" alt="Large group of students posing on the steps of Aditya Institute of Technology and Management (AITAM), Srikakulam" />
      <div className="gallery-caption">SKLM AITAM - Institution Visit</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="900" height="1600" src="/assets/img/travel/srisailam_dam.jpg" alt="Young man in an orange life jacket on a boat ride across the Srisailam reservoir, with green hills along the shore" />
      <div className="gallery-caption">Srisailam Dam - Hydroelectric Project</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="720" height="1280" src="/assets/img/travel/thala_for_reason.jpg" alt="Young man with a backpack smiling on platform 8 of a railway station on a misty morning, a goods train beside the platform" />
      <div className="gallery-caption">Thala for Reason - Event Participation</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1197" height="1600" src="/assets/img/travel/thanjavur.jpg" alt="Carved stone gopuram gateway at the Brihadeeswarar Temple in Thanjavur at dusk, with visitors walking through the arch" />
      <div className="gallery-caption">Thanjavur - Historical City</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1600" height="2134" src="/assets/img/travel/trad.jpg" alt="Young man in a black shirt and a traditional white dhoti with a gold border, standing under a blue covered walkway" />
      <div className="gallery-caption">Traditional Event - Cultural Celebration</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1599" height="1599" src="/assets/img/travel/vicotira_mahal.jpg" alt="Young man standing in the gardens in front of the white marble Victoria Memorial in Kolkata" />
      <div className="gallery-caption">Victoria Mahal - Palace Architecture</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1600" height="1644" src="/assets/img/travel/viza.jpg" alt="Young man in a blue shirt sitting on dark rocks by the sea as waves break behind him in Visakhapatnam" />
      <div className="gallery-caption">Vizag - Port City</div>
    </div>
    <div className="gallery-item" data-category="travelling">
      <img loading="lazy" decoding="async" className="gallery-img" width="1197" height="1600" src="/assets/img/travel/vizag_beach.jpg" alt="Young man standing on a promenade above a crowded sandy beach and blue sea at Visakhapatnam" />
      <div className="gallery-caption">Vizag Beach - Coastal Beauty</div>
    </div>
  </div>

  

  {/*  Back-to-top button  */}
  

  {/*  jQuery  */}
  
  {/*  Bootstrap JS Library  */}
  
  {/*  html file include script | used for navbar and footer  */}
  
  

  

  

    </>
  );
}
