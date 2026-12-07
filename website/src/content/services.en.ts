import type { Service } from "./types";

const DELIVERABLE_HEAD = ["Deliverable", "Format", "Typical use"];

export const servicesEn: Service[] = [
  /* ------------------------------------------------------------------ 01 */
  {
    key: "topographic",
    number: "01",
    name: "Topographic Surveying",
    navText: "UAV, LiDAR, GNSS and total station surveys for design-grade terrain data",
    summary:
      "Terrain and site data from UAV photogrammetry, drone LiDAR, GNSS/RTK, total station, mobile mapping and SLAM, tied to checked survey control.",
    metaTitle: "Topographic Survey Services in Saudi Arabia",
    metaDescription:
      "Topographic, land and engineering surveys in Saudi Arabia: UAV and LiDAR mapping, GNSS/RTK and total station, control, corridor and boundary surveys. DWG, GIS.",
    h1: "Topographic Surveying Services in Saudi Arabia",
    lede:
      "Topographic surveys, land surveys and engineering surveys for design, tender and construction. Each site is captured with the right mix of UAV photogrammetry, drone LiDAR, GNSS/RTK, total station, mobile mapping and SLAM, tied to checked survey control and delivered in CAD and GIS formats.",
    image: {
      src: "/images/drone-topographic-survey-saudi-arabia.webp",
      alt: "Topographic survey in Saudi Arabia with a total station, GNSS receiver and survey drone in a mountain valley",
    },
    facts: [
      { label: "Methods", value: "UAV, LiDAR, GNSS RTK/PPK, total station, MMS, SLAM" },
      { label: "Outputs", value: "Topographic plans, contours, DTM / DSM, point clouds" },
      { label: "Formats", value: "DWG, DXF, LAS / LAZ, GeoTIFF, SHP, XYZ / CSV" },
      { label: "To quote", value: "Boundary or route, area, datum and accuracy" },
    ],
    overview: {
      title: "Survey data engineers can design from",
      paragraphs: [
        "A topographic survey records the shape of the ground and everything on it: levels, slopes, drainage lines, roads, structures, fences, utilities that are visible at the surface and the boundaries between them. Designers use it to set finished levels, calculate cut and fill, align roads and pipelines, and check what already exists before they draw anything new.",
        "No single instrument suits every site. Open desert plots are mapped efficiently from the air, vegetated wadis and corridors suit LiDAR, hard detail around buildings and plant needs a total station, and long roads are captured from a moving vehicle. TERREN plans the capture method around the area, terrain, required accuracy and site rules, then ties every dataset to the same survey control.",
        "Control is established with GNSS and checked independently, so drawings, models and point clouds line up with the project coordinate system, whether that is the national reference frame, UTM or a project grid. The survey report states the control used, the checks made and the results achieved.",
      ],
    },
    capabilitiesTitle: "Topographic survey capabilities",
    capabilitiesIntro:
      "Seven capture methods, chosen and combined for each site so the data is complete, consistent and fit for design.",
    capabilities: [
      {
        id: "aerial-uav-topographic-survey",
        title: "Aerial Topographic Surveys — UAV",
        paragraphs: [
          "A UAV flies a planned grid over the site and records thousands of overlapping, geotagged images. Photogrammetric processing turns them into a dense point cloud, an orthomosaic and a surface model, from which ground levels and contours are extracted.",
          "UAV photogrammetry suits open plots, earthworks, master-plan areas and sites that are slow or unsafe to walk. Flight height, image overlap and ground sample distance are set from the accuracy the design needs, and ground control and checkpoints are placed to suit.",
        ],
        points: [
          "Large-area site and terrain mapping",
          "Orthomosaic, DSM and DTM from one flight",
          "Contours at the agreed interval",
          "RTK / PPK positioning with ground checkpoints",
        ],
      },
      {
        id: "drone-lidar-mapping",
        title: "Aerial & Drone LiDAR Mapping",
        paragraphs: [
          "LiDAR measures distance with laser pulses, recording millions of points per second as a georeferenced point cloud. Because a pulse can return from the ground through gaps in vegetation, LiDAR can model terrain under palms, scrub and plantations where photogrammetry only sees the canopy.",
          "Classified LiDAR point clouds produce bare-earth elevation models, contours and cross sections for large areas and long corridors. It also captures thin features such as overhead lines and the edges of steep cuts more reliably than imagery alone.",
        ],
        points: [
          "Ground classification and bare-earth DTM",
          "Terrain under vegetation where gaps allow",
          "Corridor mapping for roads, pipelines and power lines",
          "Large-area elevation modelling",
        ],
      },
      {
        id: "ground-conventional-surveying",
        title: "Ground / Conventional Surveying",
        paragraphs: [
          "Ground survey remains the reference for engineering detail. GNSS receivers working in RTK mode give real-time positions from a base station or correction network, while PPK and static GNSS are post-processed where higher confidence or longer baselines are needed.",
          "A total station measures angles and distances to features that need tight positional accuracy: building corners, kerbs, invert levels, manholes, structural elements and plant. Digital levelling transfers heights between benchmarks where vertical accuracy matters most, such as drainage and floor levels.",
        ],
        points: [
          "GNSS RTK, PPK and static observations",
          "Total station detail and setting-out",
          "Precise levelling and benchmark transfer",
          "Spot levels, inverts and hard detail",
        ],
      },
      {
        id: "mobile-mapping-mms",
        title: "Mobile Mapping — MMS",
        paragraphs: [
          "A mobile mapping system combines laser scanners, cameras, GNSS and an inertial measurement unit on a vehicle. It captures roads, streets and linear assets at traffic speed, without closing lanes or putting surveyors on the carriageway.",
          "The result is a georeferenced point cloud with panoramic imagery, from which road surfaces, kerbs, signs, poles, barriers and building frontages are extracted. Ground control along the route is used to check and adjust the trajectory.",
        ],
        points: [
          "Road and highway corridors",
          "Urban streets and building frontages",
          "Road furniture and asset inventories",
          "Reduced time on live carriageways",
        ],
      },
      {
        id: "handheld-slam-mapping",
        title: "Handheld / SLAM Mapping",
        paragraphs: [
          "SLAM (simultaneous localisation and mapping) scanners are carried by hand, on a pole or on a backpack. They build a point cloud continuously while the operator walks, without setting up at fixed stations.",
          "SLAM is efficient in places where static scanning or GNSS would be slow: plant rooms, stairwells, tunnels, culverts, dense compounds and interiors. Accuracy depends on the route walked and on control, so it is used where its tolerance suits the deliverable and combined with fixed control where needed.",
        ],
        points: [
          "Interiors, plant rooms and congested areas",
          "Tunnels, culverts and GNSS-denied spaces",
          "Rapid existing-condition capture",
          "Tied to control targets where required",
        ],
      },
      {
        id: "geodetic-control-boundary-surveys",
        title: "Geodetic Control & Boundary Surveys",
        paragraphs: [
          "Every survey depends on its control. We establish and densify control networks with static GNSS and traverse, set permanent benchmarks, and provide coordinates and heights that design teams, contractors and later surveys can all work from.",
          "Boundary surveys locate and verify plot corners and limits against title documents, approved plans and coordinates issued by the relevant authority, where it is legally and technically appropriate for us to do so. Boundary setting-out is recorded with photographs and coordinate schedules.",
        ],
        points: [
          "Control networks and benchmarks",
          "Coordinate establishment and transformation",
          "Boundary verification and setting-out",
          "Control reports with observed results",
        ],
      },
      {
        id: "corridor-route-surveys",
        title: "Corridor & Route Surveys",
        paragraphs: [
          "Linear projects need consistent data over long distances. Corridor surveys capture a defined width along a proposed or existing alignment for roads, rail, pipelines, power transmission lines, utilities and other long infrastructure.",
          "Depending on length and terrain, the corridor is captured by UAV, drone LiDAR, mobile mapping or ground survey, and delivered as strip plans, longitudinal profiles and cross sections at the chainage interval the designer specifies.",
        ],
        points: [
          "Roads, rail and access tracks",
          "Oil, gas and water pipelines",
          "Overhead power transmission lines",
          "Longitudinal profiles and cross sections",
        ],
      },
    ],
    technical: {
      title: "Choosing the survey method",
      intro:
        "Most projects combine methods. This is how each one is typically used on Saudi sites.",
      table: {
        head: ["Method", "Best suited to", "Consider"],
        rows: [
          ["UAV photogrammetry", "Open plots, earthworks, master-plan areas", "Needs visible ground; vegetation and water reduce ground data"],
          ["Drone LiDAR", "Vegetated ground, corridors, steep terrain, overhead lines", "Higher capture cost; classification needed for bare earth"],
          ["GNSS RTK / PPK", "Control, levels, open-sky detail", "Signal blocked under canopies, near tall structures and indoors"],
          ["Total station and levelling", "Hard detail, structures, drainage, tight tolerances", "Slower over large open areas"],
          ["Mobile mapping (MMS)", "Roads, streets and linear assets", "Needs vehicle access and control along the route"],
          ["Handheld / SLAM", "Interiors, plant rooms, tunnels", "Accuracy depends on the walked route and control"],
        ],
      },
      notes: [
        "Accuracy is stated against the method, the control and the checkpoints used, and reported in the survey report. It is not quoted as a fixed figure before the site and specification are known.",
      ],
    },
    workflow: {
      title: "How a topographic survey is delivered",
      intro: "The same sequence applies whether the site is a single plot or a 100 km corridor.",
      steps: [
        { title: "Specification and datum", text: "Coordinate system, vertical datum, accuracy, contour interval, extents and deliverables are agreed before mobilisation." },
        { title: "Survey control", text: "Control points and benchmarks are established or verified with GNSS and levelling, and ground control is placed for aerial capture." },
        { title: "Data capture", text: "UAV, LiDAR, mobile, SLAM and ground methods capture the site to the agreed plan, with site conditions recorded." },
        { title: "Processing and QA/QC", text: "Data is processed, classified and checked against independent checkpoints. Gaps are closed with ground survey." },
        { title: "Drafting and delivery", text: "Topographic plans, models and reports are issued in the agreed formats, with the control and check results documented." },
      ],
    },
    deliverables: {
      title: "Topographic survey deliverables",
      intro: "Outputs are agreed in the scope and delivered in the formats your design team uses.",
      table: {
        head: DELIVERABLE_HEAD,
        rows: [
          ["Topographic plan with existing ground levels and spot levels", "DWG, DXF, PDF", "Design base, approvals, tender drawings"],
          ["Contours", "DWG, DXF, SHP", "Grading, drainage and earthworks design"],
          ["Survey control and benchmark schedule", "PDF, CSV", "Setting-out and future surveys"],
          ["Orthomosaic", "GeoTIFF, ECW", "Base mapping and visual reference"],
          ["DTM and DSM", "GeoTIFF, LandXML, XYZ", "Volumes, flood paths and modelling"],
          ["Point cloud", "LAS, LAZ, E57", "Detailed checks and 3D modelling"],
          ["Cross sections and longitudinal profiles", "DWG, PDF", "Roads, pipelines and channels"],
          ["GIS data", "SHP, GeoPackage, GeoTIFF", "Asset records and planning"],
          ["Coordinate and level lists", "XYZ, CSV", "Engineering software import"],
        ],
      },
    },
    industries: ["construction", "transport", "oil-gas", "utilities-power", "industrial", "mining", "government"],
    scope: {
      title: "Topographic survey scope for your RFQ",
      intro: "Copy this outline into your enquiry or tender and complete the blanks.",
      lines: [
        "Topographic survey at ______ (location), area ______ ha or corridor length ______ km, width ______ m.",
        "Coordinate system ______ and vertical datum ______. Control to be established or verified from ______.",
        "Contour interval ______ m. Required horizontal and vertical accuracy ______, verified with independent checkpoints.",
        "Capture by UAV, LiDAR, mobile mapping and ground survey as required to complete the site.",
        "Deliverables: topographic plan (DWG / DXF), contours, DTM, orthomosaic, point cloud, sections and survey report.",
        "Bidder to state method, programme, drone flight approvals and site access requirements.",
      ],
    },
    needs: {
      title: "Request a topographic survey quotation",
      intro: "These details let us confirm the method and programme quickly.",
      items: [
        "Site boundary (KML, DWG or coordinates) or route alignment",
        "Area in hectares or corridor length and width",
        "Coordinate system, datum and required accuracy",
        "Contour interval and deliverable formats",
        "Target date and site access or permit rules",
      ],
    },
    faqTitle: "Topographic survey questions",
    faqs: [
      { q: "What is the difference between a topographic survey and a land survey?", a: "A land survey is the general term for measuring land. A topographic survey is a type of land survey that records levels, contours and features for design. A boundary survey is another type, focused on plot limits." },
      { q: "Do you use drones or ground survey for topographic surveys?", a: "Both. UAV photogrammetry or drone LiDAR covers large and open areas efficiently, and GNSS, total station and levelling capture hard detail and verify the aerial data. Most sites use a combination." },
      { q: "What is the difference between RTK and PPK surveying?", a: "RTK (Real-Time Kinematic) corrects GNSS positions in real time using a base station or network. PPK (Post-Processed Kinematic) applies the corrections after the survey, which is useful where a live correction link is unreliable." },
      { q: "How accurate is a topographic survey?", a: "It depends on the method, the control and the conditions on site. Accuracy requirements are agreed in the specification and the achieved results are checked against independent checkpoints and reported." },
      { q: "Which coordinate systems do you work in?", a: "The coordinate system your project specifies, such as the Saudi national reference frame (KSA-GRF17), UTM zones or a project grid, with transformations documented in the survey report." },
      { q: "Do drone surveys in Saudi Arabia need approval?", a: "Yes. Drone operations are regulated by GACA, and many sites have their own permit rules. Approvals for your site are confirmed during scoping, before a flight date is fixed." },
    ],
    regionsTitle: "Topographic surveys in every region of Saudi Arabia",
    regionsText:
      "Topographic survey, land survey and engineering survey for projects in Riyadh, the Eastern Province, Makkah and Jeddah, Madinah and Yanbu, Tabuk, Asir and every other region.",
  },

  /* ------------------------------------------------------------------ 02 */
  {
    key: "uav",
    number: "02",
    name: "Drone / UAV Services",
    navText: "Mapping, volumes, inspections, thermal imaging and progress monitoring",
    summary:
      "RTK/PPK drone mapping for stockpile volumes, asset inspections, thermal imaging, multispectral mapping, construction progress and 3D models.",
    metaTitle: "Drone & UAV Survey Services in Saudi Arabia",
    metaDescription:
      "Drone survey and UAV mapping in Saudi Arabia: RTK/PPK photogrammetry, stockpile volumes, thermal imaging, asset inspection, progress monitoring and orthomosaics.",
    h1: "Drone & UAV Survey Services in Saudi Arabia",
    lede:
      "Drone surveys and UAV mapping for engineering, construction, industrial and energy sites. We capture georeferenced imagery and data for volumes, inspections, thermal imaging surveys, progress records and 3D models, processed with RTK/PPK positioning and checked against ground control.",
    image: {
      src: "/images/drone-thermal-inspection-saudi-arabia.webp",
      alt: "Drone thermal imaging survey of an industrial plant in Saudi Arabia",
    },
    facts: [
      { label: "Positioning", value: "RTK / PPK GNSS with ground control and checkpoints" },
      { label: "Sensors", value: "Survey RGB, thermal and multispectral payloads, scoped per project" },
      { label: "Outputs", value: "Orthomosaics, volumes, 3D meshes, inspection reports" },
      { label: "To quote", value: "Location, area or asset list, deliverables" },
    ],
    overview: {
      title: "Aerial data with survey discipline",
      paragraphs: [
        "A drone is only as useful as the data it brings back. TERREN plans each UAV flight around the decision the data has to support: a volume for a monthly valuation, a defect list for a maintenance team, a progress record for a client report or a surface for design.",
        "Every mapping flight is positioned with RTK or PPK GNSS and checked against ground control and independent checkpoints, so measurements, volumes and models are traceable and repeatable between visits.",
        "Inspection and thermal flights are planned around the asset, the sensor and the conditions. Findings are located, photographed and reported in a form the maintenance or engineering team can act on.",
      ],
    },
    capabilitiesTitle: "Drone and UAV capabilities",
    capabilitiesIntro: "Six UAV services, each delivered with georeferenced data and a clear report.",
    capabilities: [
      {
        id: "volumetric-stockpile-calculations",
        title: "Volumetric & Stockpile Calculations",
        paragraphs: [
          "A drone stockpile survey captures every pile on site in a single flight, without people climbing on loose material. The surface model is compared with a base surface or design level to calculate stockpile volumes, earthwork quantities and cut and fill.",
          "Repeat surveys on the same control give consistent monthly volumes for quarries, mines, ports, batching plants and earthworks contracts, with a volume report and plan for each pile or area.",
        ],
        points: [
          "Stockpile survey and volume calculation",
          "Earthwork volume and cut and fill surveys",
          "Mining and quarry stockpiles",
          "Repeatable monthly measurement",
        ],
      },
      {
        id: "asset-infrastructure-inspections",
        title: "Asset & Infrastructure Inspections",
        paragraphs: [
          "Drone inspection gives a close, recorded view of assets that are difficult or hazardous to reach: industrial structures, towers, roofs, facades, bridges, tanks and elevated pipework. Teams see the condition before anyone works at height.",
          "Imagery is captured to a planned pattern, referenced to the asset and reviewed to log visible defects such as corrosion, cracking, missing fixings or damaged cladding. Inspection is visual and does not replace hands-on testing where that is required.",
        ],
        points: [
          "Roofs, facades and building envelopes",
          "Towers, structures and bridges",
          "Industrial assets and elevated equipment",
          "Located, photographed defect logs",
        ],
      },
      {
        id: "thermal-imaging-surveys",
        title: "Thermal Imaging Surveys",
        paragraphs: [
          "UAV thermography uses a radiometric thermal camera to record surface temperatures. Hot spots and abnormal temperature patterns can indicate faults in solar PV modules, electrical connections, insulation, roofs and process equipment.",
          "Drone thermal inspection is planned around the time of day, irradiance and weather so the readings are meaningful. Each finding is located on a map or asset reference with paired thermal and visual images, so it can be checked and repaired.",
        ],
        points: [
          "Solar PV thermography",
          "Electrical asset inspection",
          "Industrial thermal surveys",
          "Roof moisture and insulation checks",
        ],
      },
      {
        id: "multispectral-mapping",
        title: "Multispectral Mapping",
        paragraphs: [
          "Multispectral cameras record light in bands beyond what the eye sees, including red-edge and near-infrared. Vegetation indices such as NDVI derived from these bands show differences in plant health and ground cover across a site.",
          "Typical uses are landscape and irrigation monitoring, agricultural plots and environmental baseline records. Multispectral mapping is scoped project by project, including the bands, timing and ground checks needed for the results to be useful.",
        ],
        points: [
          "Vegetation health indices (NDVI)",
          "Landscape and irrigation monitoring",
          "Agricultural plots",
          "Environmental baseline records",
        ],
      },
      {
        id: "construction-progress-monitoring",
        title: "Construction Progress Monitoring",
        paragraphs: [
          "Repeat UAV capture on fixed control creates a dated, measurable record of a construction site. Orthomosaic progress records and surface models can be compared visit by visit to show what has changed and how much material has moved.",
          "Progress mapping supports client reports, claims, earthworks quantities and coordination between contractors, and gives remote stakeholders an accurate view of the site.",
        ],
        points: [
          "Repeat capture on the same control",
          "Orthomosaic progress records",
          "Visual comparison between visits",
          "Site documentation for reports and claims",
        ],
      },
      {
        id: "3d-modeling-orthomosaics",
        title: "3D Modeling & Orthomosaics",
        paragraphs: [
          "Photogrammetry turns overlapping drone images into an orthomosaic (a single, scale-correct orthophoto of the site), a dense point cloud, a textured 3D mesh and digital surface models.",
          "These outputs support design, planning approvals, stakeholder presentations and asset records, and can be loaded into CAD, GIS and BIM software in standard formats.",
        ],
        points: [
          "Orthomosaic and orthophoto",
          "Textured 3D mesh",
          "Point cloud",
          "Digital surface models",
        ],
      },
    ],
    technical: {
      title: "RTK & PPK drone surveying",
      intro:
        "RTK and PPK make drone data accurate enough for engineering. These are the terms that appear in specifications and survey reports.",
      table: {
        head: ["Term", "What it means", "Why it matters"],
        rows: [
          ["RTK — Real-Time Kinematic", "The drone's GNSS position is corrected in flight using a base station or correction network.", "Accurate image positions with fewer ground control points, when the correction link is stable."],
          ["PPK — Post-Processed Kinematic", "Raw GNSS data from the drone and a base station is processed together after the flight.", "Reliable where the live link drops, such as remote sites and long flights."],
          ["GNSS corrections", "Data from a known reference station that removes position errors.", "The base of both RTK and PPK; its coordinates must be correct."],
          ["Ground control points (GCPs)", "Surveyed targets used to fix and adjust the model.", "Still required on many projects, especially for tight vertical tolerances."],
          ["Checkpoints", "Surveyed points that are not used in processing.", "Independent proof of the achieved accuracy."],
          ["Georeferencing", "Placing the data in the project coordinate system and datum.", "Lets drone data line up with drawings and other surveys."],
          ["QA/QC", "Checks on control, processing and outputs before issue.", "The results are reported, not assumed."],
        ],
      },
      notes: [
        "RTK and PPK reduce the number of ground control points needed, but they do not remove the need for control and independent checkpoints. The amount of control is set from the site, the tolerance and the specification.",
        "Achieved accuracy is reported with the method, ground sample distance and checkpoint results, rather than promised as a fixed figure.",
      ],
    },
    workflow: {
      title: "How a drone survey is delivered",
      intro: "Planned around the decision the data must support.",
      steps: [
        { title: "Scope and approvals", text: "Area or assets, outputs and accuracy are agreed. GACA flight approval and site permits are confirmed." },
        { title: "Flight planning", text: "Altitude, overlap, sensor settings and timing are set for the deliverable and the site conditions." },
        { title: "Control and capture", text: "Ground control and checkpoints are surveyed, and the flights are carried out with RTK or PPK positioning." },
        { title: "Processing and QA/QC", text: "Images are processed into maps, models and volumes, and checked against the checkpoints." },
        { title: "Reporting", text: "Deliverables, volume reports and inspection findings are issued in the agreed formats." },
      ],
    },
    deliverables: {
      title: "Drone survey deliverables",
      intro: "Outputs agreed in the scope, in formats ready for engineering and asset teams.",
      table: {
        head: DELIVERABLE_HEAD,
        rows: [
          ["Orthomosaic", "GeoTIFF, ECW, JPG tiles", "Base mapping and progress records"],
          ["DSM / DTM and contours", "GeoTIFF, DWG, LandXML", "Design, drainage and volumes"],
          ["Stockpile and earthwork volume report", "PDF, XLSX, DWG", "Inventory, valuations and quantities"],
          ["Point cloud and 3D mesh", "LAS, LAZ, OBJ, SLPK", "Modelling, visualisation and checks"],
          ["Inspection report with located defects", "PDF, XLSX", "Maintenance planning"],
          ["Thermal imagery and findings", "Radiometric JPG, PDF report", "Fault finding and repair"],
          ["Multispectral index maps", "GeoTIFF, PDF", "Vegetation and irrigation monitoring"],
        ],
      },
    },
    industries: ["construction", "mining", "utilities-power", "oil-gas", "industrial", "transport", "government"],
    scope: {
      title: "Drone survey scope for your RFQ",
      intro: "Copy this outline into your enquiry or tender and complete the blanks.",
      lines: [
        "UAV survey at ______ (location), area ______ ha or ______ assets.",
        "Purpose: mapping / volumes / inspection / thermal imaging / progress monitoring (delete as appropriate).",
        "Coordinate system ______ and datum ______. Positioning by RTK or PPK with ground control and independent checkpoints.",
        "Deliverables: ______ (orthomosaic, DSM / DTM, volume report, inspection report, thermal findings).",
        "Frequency: single visit / repeat every ______.",
        "Bidder to obtain GACA flight approval and comply with site permit and HSE requirements.",
      ],
    },
    needs: {
      title: "Request a drone survey quotation",
      intro: "Send these details and we will confirm the flight plan, programme and price.",
      items: [
        "Site location or KML boundary",
        "Area, number of stockpiles or list of assets",
        "Purpose and deliverables required",
        "One-off or repeat surveys",
        "Site permit, HSE and access requirements",
      ],
    },
    faqTitle: "Drone survey questions",
    faqs: [
      { q: "How accurate is a drone survey?", a: "It depends on flight height, the camera, RTK or PPK positioning and the ground control used. Accuracy is agreed in the specification, then verified with independent checkpoints and reported." },
      { q: "Are ground control points still needed with an RTK drone?", a: "Often, yes. RTK and PPK reduce the number of control points, but control and checkpoints are still used to verify and, where needed, adjust the model." },
      { q: "How are stockpile volumes calculated from a drone survey?", a: "The drone survey produces a surface model of each pile. It is compared with a base surface, such as the original ground or a surveyed floor level, to calculate the volume." },
      { q: "Which assets can you inspect with thermal imaging?", a: "Solar PV arrays, electrical equipment, roofs and industrial assets where surface temperature gives useful information. The method and timing are confirmed for each asset type." },
      { q: "Do you need approval to fly a drone on our site?", a: "Drone flights in Saudi Arabia need GACA approval, and industrial and secure sites have their own rules. Approvals are confirmed during scoping." },
      { q: "Can you repeat the survey every month?", a: "Yes. Repeat surveys flown on the same control are used for monthly volumes, progress records and comparisons between visits." },
    ],
    regionsTitle: "Drone surveys across Saudi Arabia",
    regionsText:
      "Drone survey, UAV mapping, stockpile surveys and drone thermal inspection in Riyadh, Dammam, Jubail, Jeddah, Yanbu and project sites in all 13 regions, subject to flight approval.",
  },

  /* ------------------------------------------------------------------ 03 */
  {
    key: "scanning",
    number: "03",
    name: "3D Laser Scanning & Reality Capture",
    navText: "TLS, scan to BIM, plant scanning, measured surveys and monitoring",
    summary:
      "Terrestrial laser scanning and point cloud surveys for as-built records, scan to BIM, industrial plants, measured buildings and deformation monitoring.",
    metaTitle: "3D Laser Scanning & Reality Capture Saudi Arabia",
    metaDescription:
      "3D laser scanning in Saudi Arabia: terrestrial laser scanning (TLS), scan to BIM, as-built surveys, plant and refinery scanning, monitoring and digital twins.",
    h1: "3D Laser Scanning & Reality Capture Services in Saudi Arabia",
    lede:
      "3D laser scanning and reality capture for buildings, industrial plants and infrastructure. Terrestrial laser scanning records existing conditions as a dense, measurable point cloud, which we register, check and turn into as-built drawings, BIM models and digital twins.",
    facts: [
      { label: "Capture", value: "Terrestrial laser scanning (TLS), SLAM and UAV" },
      { label: "Outputs", value: "Registered point clouds, as-built drawings, BIM models" },
      { label: "Formats", value: "E57, RCP, LAS, RVT, IFC, DWG" },
      { label: "To quote", value: "Building or plant area, detail level, deliverables" },
    ],
    overview: {
      title: "Existing conditions, measured in 3D",
      paragraphs: [
        "Design for an existing building or plant is only as good as the record of what is there. Drawings are often out of date, and tape measurements miss what matters in congested spaces. A laser scanner records every visible surface from each station as millions of measured points.",
        "Scans from many stations are registered into one point cloud, checked for accuracy and tied to the project coordinate system. Engineers can measure from it, check clashes against new design and model the existing conditions without returning to site.",
        "TERREN delivers the registered point cloud on its own or as part of a scan to BIM, as-built drawing or digital twin package, with the modelling scope and level of detail agreed in advance.",
      ],
    },
    capabilitiesTitle: "Laser scanning and reality capture capabilities",
    capabilitiesIntro: "From a single plant room to a full facility, captured once and used by every discipline.",
    capabilities: [
      {
        id: "terrestrial-laser-scanning",
        title: "Terrestrial Laser Scanning — TLS",
        paragraphs: [
          "Static terrestrial laser scanning measures the surroundings from a tripod at a series of stations, producing a high-density spatial record of complex geometry: structural steel, pipework, ducts, façades and equipment.",
          "Stations are linked by targets or cloud-to-cloud registration and tied to survey control. The result is a point cloud survey that captures existing conditions with the detail and consistency hand measurement cannot reach.",
        ],
        points: [
          "High-density point cloud generation",
          "Existing-condition documentation",
          "Complex geometry and congested spaces",
          "Registered to survey control",
        ],
      },
      {
        id: "scan-to-bim-as-built-modeling",
        title: "Scan-to-BIM & As-Built Modeling",
        paragraphs: [
          "Scan to BIM converts the registered point cloud into an as-built model in Revit or other BIM platforms: architecture, structure and MEP elements modelled to the agreed specification. Point cloud to BIM avoids redrawing from old drawings that no longer match the site.",
          "The level of detail, element categories and tolerances are agreed in the modelling scope before work starts, and the model is checked against the point cloud before delivery.",
        ],
        points: [
          "As-built survey and as-built modelling",
          "Point cloud to BIM (Revit, IFC)",
          "Architectural, structural and MEP elements",
          "Model checked against the scan",
        ],
      },
      {
        id: "industrial-plant-refinery-scanning",
        title: "Industrial Plant & Refinery Scanning",
        paragraphs: [
          "Brownfield and plant modification projects depend on accurate as-built data. Industrial laser scanning records pipe racks, process areas, mechanical rooms, tie-in points and structures in oil and gas facilities, refineries, petrochemical and industrial plants.",
          "Scanning reduces time in operating areas and the risk of fabrication errors at tie-ins. Work follows the site's permit-to-work, gas testing and induction rules, and scanner suitability for the area classification is confirmed during planning.",
        ],
        points: [
          "Pipe racks and process areas",
          "Mechanical rooms and tie-in points",
          "Brownfield and plant as-built surveys",
          "Planned to site permit-to-work rules",
        ],
      },
      {
        id: "measured-building-surveys",
        title: "Measured Building Surveys",
        paragraphs: [
          "A measured building survey records building geometry for refurbishment, extensions, change of use and facility records. From the point cloud we produce floor plans, sections, elevations and façade drawings.",
          "Laser scanning captures irregular walls, ceiling voids and façade detail accurately, and the same data serves as a BIM input if a model is needed later.",
        ],
        points: [
          "Floor plans, sections and elevations",
          "Façade capture",
          "Existing conditions for design",
          "BIM inputs from the same scan",
        ],
      },
      {
        id: "deformation-structural-monitoring",
        title: "Deformation & Structural Monitoring",
        paragraphs: [
          "Repeat scans and surveys tied to stable control show how a structure, excavation, slope or embankment changes over time. Comparing epochs reveals displacement, settlement and deformation across a whole surface rather than at a few points.",
          "Monitoring programmes combine laser scanning with total station prisms or levelling where precise point movement is needed, and report changes against agreed trigger values.",
        ],
        points: [
          "Repeat scanning on stable control",
          "Surface deviation and displacement maps",
          "Settlement and deformation reports",
          "Combined with total station monitoring",
        ],
      },
      {
        id: "digital-twins-virtual-walkthroughs",
        title: "Digital Twins & Virtual Walkthroughs",
        paragraphs: [
          "Registered point clouds and panoramic imagery can be published as a navigable virtual walkthrough of a site, giving teams who cannot visit a measurable view of existing conditions.",
          "Combined with BIM models and asset data, the reality capture becomes the base of a digital twin for operations, maintenance and future modifications.",
        ],
        points: [
          "Panoramic virtual walkthroughs",
          "Measurable web-based point clouds",
          "Base data for digital twins",
          "Remote site review for project teams",
        ],
      },
    ],
    technical: {
      title: "From reality capture to engineering deliverable",
      intro:
        "Every scanning project follows the same chain. Each stage is checked before the next begins.",
      table: {
        head: ["Stage", "What happens", "Checked by"],
        rows: [
          ["Reality capture", "TLS, SLAM or UAV capture planned for coverage and detail", "Station plan and field coverage review"],
          ["Point cloud registration", "Scans joined into one cloud and tied to control", "Registration and control residuals"],
          ["QA/QC", "Noise removed, gaps and accuracy reviewed", "Independent check measurements"],
          ["Modeling", "As-built drawings or BIM elements created from the cloud", "Model-to-cloud deviation checks"],
          ["Engineering / BIM deliverable", "Files issued in the agreed formats and structure", "Deliverable checklist against the scope"],
        ],
      },
      notes: [
        "The modelling level of detail is agreed in the scope for each project. It is not assumed from a generic standard.",
      ],
    },
    workflow: {
      title: "How a laser scanning project runs",
      intro: "Scoped around what the model or drawings will be used for.",
      steps: [
        { title: "Scope and detail level", text: "Areas, deliverables, modelling categories and tolerances are agreed, together with access and permit rules." },
        { title: "Control and scanning", text: "Control targets are surveyed, and scanning is carried out to a station plan for full coverage." },
        { title: "Registration and QA/QC", text: "Scans are registered, cleaned and checked against control before modelling." },
        { title: "Modelling and drafting", text: "As-built drawings, BIM models or meshes are produced and checked against the point cloud." },
        { title: "Delivery", text: "Point clouds, models and drawings are issued with a registration and QA report." },
      ],
    },
    deliverables: {
      title: "Laser scanning deliverables",
      intro: "Delivered in the formats your design and BIM teams already use.",
      table: {
        head: DELIVERABLE_HEAD,
        rows: [
          ["Registered point cloud", "E57, RCP / RCS, LAS", "Measurement, clash checks, modelling"],
          ["As-built BIM model", "RVT, IFC", "Design coordination and records"],
          ["Floor plans, sections and elevations", "DWG, PDF", "Refurbishment and renovation design"],
          ["Plant as-built 3D model", "DWG, IFC, native plant formats on request", "Tie-ins and brownfield modifications"],
          ["Deviation and deformation reports", "PDF, colour maps", "Monitoring and quality checks"],
          ["Virtual walkthrough", "Web viewer, panoramic imagery", "Remote review and digital twin base"],
        ],
      },
    },
    industries: ["oil-gas", "industrial", "construction", "utilities-power", "transport", "government"],
    scope: {
      title: "Laser scanning scope for your RFQ",
      intro: "Copy this outline into your enquiry or tender and complete the blanks.",
      lines: [
        "3D laser scanning of ______ (building / plant area / structure), approximate area ______ m² or ______ levels.",
        "Registered point cloud tied to ______ coordinate system, with registration report.",
        "Deliverables: ______ (point cloud, as-built drawings, BIM model, plant model).",
        "Modelling detail and element categories: ______. Tolerance: ______.",
        "Site permit-to-work, induction and area classification requirements: ______.",
        "Bidder to state method, station plan approach and programme.",
      ],
    },
    needs: {
      title: "Request a laser scanning quotation",
      intro: "These details let us plan stations, time on site and modelling effort.",
      items: [
        "Building or plant location and area to capture",
        "Photos or existing drawings, if available",
        "Deliverables: point cloud, drawings or BIM model",
        "Modelling detail and software (Revit, AutoCAD, plant design)",
        "Site access, permit and safety requirements",
      ],
    },
    faqTitle: "3D laser scanning questions",
    faqs: [
      { q: "What is scan to BIM?", a: "Scan to BIM is the process of creating a BIM model, usually in Revit or IFC, from a laser scan point cloud, so the model matches the building or plant as it exists." },
      { q: "What is the difference between TLS and SLAM scanning?", a: "TLS scans from fixed tripod stations and gives the highest detail and consistency. SLAM scanners are carried while walking, which is faster in interiors and congested spaces but with a looser tolerance." },
      { q: "Can you scan an operating plant?", a: "Yes, subject to the site's permit-to-work, induction and area classification rules. Scanning reduces time in operating areas compared with manual measurement." },
      { q: "Which file formats do you deliver?", a: "Point clouds in E57, RCP or LAS, BIM models in RVT or IFC, and drawings in DWG and PDF, as agreed in the scope." },
      { q: "How detailed will the BIM model be?", a: "The level of detail and the elements to model are agreed for each project, based on what the model will be used for." },
    ],
    regionsTitle: "3D laser scanning across Saudi Arabia",
    regionsText:
      "3D laser scanning, scan to BIM and industrial plant scanning in Riyadh, Dammam, Jubail, Ras Tanura, Jeddah, Yanbu, Rabigh and project sites in every region.",
  },

  /* ------------------------------------------------------------------ 04 */
  {
    key: "gpr",
    number: "04",
    name: "GPR & Subsurface Surveys",
    navText: "Utility detection, pre-excavation clearance, concrete scanning and voids",
    summary:
      "Ground penetrating radar and electromagnetic location to map buried utilities, clear excavations, scan concrete and detect voids before work starts.",
    metaTitle: "GPR Survey & Utility Detection in Saudi Arabia",
    metaDescription:
      "Ground penetrating radar (GPR) surveys in Saudi Arabia: underground utility detection and mapping, pre-excavation clearance, concrete scanning and void detection.",
    h1: "GPR Survey & Subsurface Investigation Services in Saudi Arabia",
    lede:
      "Ground penetrating radar surveys and underground utility detection for excavation, design and construction. We locate and map buried services, scan concrete and investigate voids and subsurface layers, then deliver the results as surveyed CAD and GIS drawings.",
    facts: [
      { label: "Methods", value: "GPR, electromagnetic locators, survey positioning" },
      { label: "Detects", value: "Utilities, rebar, conduits, voids, layer changes" },
      { label: "Outputs", value: "Utility plans, marked-out sites, radargram reports" },
      { label: "To quote", value: "Area or route, depth of interest, site conditions" },
    ],
    overview: {
      title: "Know what is below before you dig",
      paragraphs: [
        "Striking a buried cable or pipe can injure workers, shut down operations and delay a project for weeks. Records of underground utilities are often incomplete, especially on older and brownfield sites.",
        "Ground penetrating radar sends radio pulses into the ground or a structure and records the reflections from buried objects and changes in material. Combined with electromagnetic cable and pipe locators, it detects metallic and non-metallic services, and every detection is positioned by survey.",
        "Results are delivered as utility plans with depth estimates and a confidence rating for each line, so designers and excavation teams know what has been detected, how reliably, and where trial pits are still needed.",
      ],
    },
    capabilitiesTitle: "GPR and subsurface survey capabilities",
    capabilitiesIntro: "Non-destructive investigation of the ground and structures, positioned and drawn to survey standards.",
    capabilities: [
      {
        id: "underground-utility-detection-mapping",
        title: "Underground Utility Detection & Mapping",
        paragraphs: [
          "Utility surveys combine electromagnetic locators, which trace metallic pipes and live cables, with GPR, which can also detect plastic pipes, ducts and other non-metallic services.",
          "Each service is traced, marked and surveyed, then drawn on a utility plan in CAD and GIS with its type where identifiable, estimated depth and detection confidence. The plan can be merged with the topographic survey of the same site.",
        ],
        points: [
          "Metallic and non-metallic services",
          "Utility plans in CAD and GIS",
          "Estimated depths and confidence ratings",
          "Merged with topographic survey",
        ],
      },
      {
        id: "pre-excavation-clearance",
        title: "Pre-Excavation Clearance",
        paragraphs: [
          "Before excavation, piling or drilling, the work area is scanned and any detected services are marked on the ground and recorded. This supports the site's excavation permit process and reduces the risk of a utility strike.",
          "Clearance surveys are reported with photographs, a marked-up plan and a clear statement of any areas where detection was limited, so trial holes can be targeted where they are needed.",
        ],
        points: [
          "Scanning before excavation, piling or drilling",
          "Ground marking of detected services",
          "Clearance records for permits",
          "Areas of limited detection identified",
        ],
      },
      {
        id: "concrete-scanning",
        title: "Concrete Scanning",
        paragraphs: [
          "High-frequency GPR scans concrete slabs, walls and columns to locate reinforcement, post-tension tendons, conduits and embedded services before coring, cutting or drilling.",
          "Scans are marked directly on the surface and can be recorded as plans showing bar spacing, approximate cover and the positions to avoid.",
        ],
        points: [
          "Rebar and post-tension tendon location",
          "Conduits and embedded services",
          "Safe coring and anchor positions",
          "Approximate cover and spacing",
        ],
      },
      {
        id: "subsurface-void-cavity-detection",
        title: "Subsurface Void & Cavity Detection",
        paragraphs: [
          "Voids under slabs, roads and paved areas can form where fine material has washed out around leaking pipes or poor backfill. GPR highlights anomalies in the reflected signal that indicate possible voids or loose ground.",
          "Anomalies are mapped and reported for verification by coring or excavation, which confirms their extent before repair.",
        ],
        points: [
          "Voids under slabs and pavements",
          "Washout around pipes and culverts",
          "Anomaly maps for targeted verification",
          "Pre-repair investigation",
        ],
      },
      {
        id: "geotechnical-bedrock-profiling",
        title: "Geotechnical & Bedrock Profiling",
        paragraphs: [
          "Lower-frequency GPR profiles show changes between soil layers and the depth to rock or hard strata along survey lines, where ground conditions allow the signal to penetrate.",
          "The profiles help plan and interpret borehole investigations by showing how conditions vary between boreholes. They support, and do not replace, intrusive geotechnical investigation.",
        ],
        points: [
          "Soil layering and depth to rock",
          "Profiles between boreholes",
          "Input for geotechnical planning",
          "Results verified by intrusive testing",
        ],
      },
    ],
    technical: {
      title: "What affects a GPR survey",
      intro:
        "GPR is a powerful tool, but the ground decides how deep and how clearly it can see. These factors are reviewed at scoping.",
      table: {
        head: ["Factor", "Effect on results"],
        rows: [
          ["Soil moisture and salinity", "Wet, clay-rich and saline ground, including sabkha, absorbs the signal and reduces depth of detection."],
          ["Antenna frequency", "High frequencies show fine detail near the surface; low frequencies reach deeper with less detail."],
          ["Target size and material", "Larger and metallic targets reflect strongly; small plastic pipes at depth can be hard to detect."],
          ["Surface conditions", "Rough ground, reinforcement and surface clutter can mask targets below."],
          ["Records and verification", "Existing records guide the search, and trial pits confirm critical services."],
        ],
      },
      notes: [
        "No survey method can guarantee that every buried service is found. Results are reported with depth estimates and confidence ratings, and trial pits are recommended where critical services must be confirmed.",
      ],
    },
    workflow: {
      title: "How a GPR and utility survey is delivered",
      intro: "Designed for safe excavation and reliable design information.",
      steps: [
        { title: "Records and scoping", text: "Available utility records, site conditions and the depth of interest are reviewed to select the methods." },
        { title: "Field detection", text: "The area is scanned with electromagnetic locators and GPR along a planned grid or route." },
        { title: "Marking and positioning", text: "Detected services are marked on the ground and surveyed into the project coordinate system." },
        { title: "Interpretation", text: "Radargrams are processed and interpreted, and each service is given a type, depth estimate and confidence rating." },
        { title: "Reporting", text: "Utility plans, clearance records and recommendations for trial pits are issued." },
      ],
    },
    deliverables: {
      title: "GPR survey deliverables",
      intro: "Positioned results that can be used directly in design and excavation planning.",
      table: {
        head: DELIVERABLE_HEAD,
        rows: [
          ["Underground utility plan", "DWG, DXF, PDF", "Design and clash avoidance"],
          ["GIS utility layers", "SHP, GeoPackage", "Asset records"],
          ["Ground marking and clearance record", "On site, PDF with photographs", "Excavation permits"],
          ["Concrete scan markings and plans", "On surface, PDF", "Coring, cutting and anchoring"],
          ["Radargram and anomaly report", "PDF", "Void investigation and ground profiling"],
        ],
      },
    },
    industries: ["oil-gas", "utilities-power", "transport", "construction", "industrial", "government"],
    scope: {
      title: "GPR and utility survey scope for your RFQ",
      intro: "Copy this outline into your enquiry or tender and complete the blanks.",
      lines: [
        "Underground utility detection and mapping at ______ (location), area ______ m² or route length ______ m.",
        "Methods: GPR and electromagnetic location, with detected services surveyed in ______ coordinate system.",
        "Depth of interest ______ m. Known utility records to be provided by ______.",
        "Deliverables: utility plan (DWG / PDF) with depth estimates and confidence ratings, ground marking and clearance record.",
        "Trial pit recommendations for critical services.",
        "Site permit, induction and HSE requirements: ______.",
      ],
    },
    needs: {
      title: "Request a GPR survey quotation",
      intro: "These details help us select the right antennas and methods.",
      items: [
        "Site location and area or route to scan",
        "Purpose: design, pre-excavation clearance or concrete scanning",
        "Depth of interest and ground or surface type",
        "Any existing utility records or drawings",
        "Site permit and access requirements",
      ],
    },
    faqTitle: "GPR survey questions",
    faqs: [
      { q: "What is a GPR survey?", a: "A ground penetrating radar survey sends radio pulses into the ground or a structure and records the reflections, revealing buried utilities, reinforcement, voids and changes in material." },
      { q: "Can GPR detect plastic pipes?", a: "Often, yes. Unlike cable locators, GPR responds to changes in material, so it can detect plastic pipes and ducts, depending on their size, depth and the soil conditions." },
      { q: "How deep can GPR see?", a: "It depends on the soil and the antenna. In dry sand GPR can reach several metres; in wet, clay-rich or saline ground the depth is much less. This is assessed at scoping." },
      { q: "Will a GPR survey find every utility?", a: "No method guarantees that. Results are reported with confidence ratings, and trial pits are recommended where critical services must be confirmed." },
      { q: "Do you scan concrete before coring?", a: "Yes. Concrete scanning locates rebar, tendons and conduits so cores, cuts and anchors can be placed safely." },
    ],
    regionsTitle: "GPR surveys across Saudi Arabia",
    regionsText:
      "GPR survey, utility detection and concrete scanning in Riyadh, Dammam, Al Khobar, Jubail, Jeddah, Makkah, Madinah and project sites in all 13 regions.",
  },

  /* ------------------------------------------------------------------ 05 */
  {
    key: "hydrographic",
    number: "05",
    name: "Bathymetric & Hydrographic Surveys",
    navText: "Single-beam, multibeam, USV, sonar, dredging and coastal surveys",
    summary:
      "Single-beam and multibeam bathymetry, USV surveys, side-scan sonar, dredging volumes and coastal mapping for ports, marine and water projects.",
    metaTitle: "Bathymetric & Hydrographic Survey Saudi Arabia",
    metaDescription:
      "Hydrographic and bathymetric surveys in Saudi Arabia: single-beam and multibeam echo sounding, USV surveys, side-scan sonar, dredging volumes and coastal mapping.",
    h1: "Bathymetric & Hydrographic Survey Services in Saudi Arabia",
    lede:
      "Bathymetric and hydrographic surveys for ports, marinas, coastal developments, intakes, outfalls, reservoirs and dredging projects. We measure water depth and map the seabed with echo sounders, unmanned surface vessels and sonar, tied to the same control and datums as your land survey.",
    facts: [
      { label: "Methods", value: "Single-beam, multibeam, USV, side-scan sonar, SBP" },
      { label: "Waters", value: "Red Sea and Arabian Gulf coasts, ports, reservoirs" },
      { label: "Outputs", value: "Bathymetric charts, seabed models, dredge volumes" },
      { label: "To quote", value: "Area, depths, survey standard and datum" },
    ],
    overview: {
      title: "Depth and seabed data you can design and dredge to",
      paragraphs: [
        "Marine and coastal projects need the same quality of data below the water as above it. A bathymetric survey measures depth across a water body and produces a seabed surface for design, dredging, navigation and environmental studies.",
        "TERREN plans each hydrographic survey around the area, depth range and required standard, choosing single-beam or multibeam echo sounding, an unmanned surface vessel for shallow or restricted water, and sonar where seabed features and obstructions must be found.",
        "Soundings are corrected for tide, vessel motion and sound velocity, reduced to the agreed vertical datum and merged with topographic survey of the shoreline, so the land and seabed form one continuous model.",
      ],
    },
    capabilitiesTitle: "Hydrographic survey capabilities",
    capabilitiesIntro: "Echo sounding, sonar and shoreline mapping for marine, coastal and inland waters.",
    capabilities: [
      {
        id: "single-multibeam-bathymetry",
        title: "Single-Beam & Multi-Beam Bathymetry",
        paragraphs: [
          "Single-beam echo sounders measure depth directly below the vessel along planned survey lines. They are efficient for channels, reservoirs and routine depth checks where line spacing meets the specification.",
          "Multibeam echo sounders measure a wide swath of depths across the track, giving full seabed coverage. They are used where small features, slopes and complete surfaces matter, such as berths, approach channels and structures.",
        ],
        points: [
          "Single-beam line surveys",
          "Multibeam full-coverage seabed mapping",
          "Tide, motion and sound velocity correction",
          "Reduced to chart or project datum",
        ],
      },
      {
        id: "usv-surveys",
        title: "Unmanned Surface Vessel — USV Surveys",
        paragraphs: [
          "An unmanned surface vessel carries the echo sounder and GNSS on a small remotely controlled hull. It reaches shallow water, marinas, intakes, ponds and reservoirs where a crewed boat is impractical or unsafe.",
          "USVs reduce the need for people on the water and can run planned survey lines precisely, giving consistent coverage in confined areas.",
        ],
        points: [
          "Shallow and restricted waters",
          "Marinas, intakes and lagoons",
          "Reservoirs, ponds and lakes",
          "Fewer people on the water",
        ],
      },
      {
        id: "side-scan-sonar-sub-bottom-profiling",
        title: "Side-Scan Sonar & Sub-Bottom Profiling",
        paragraphs: [
          "Side-scan sonar produces an acoustic image of the seabed, showing debris, obstructions, rock outcrops, pipelines and changes in seabed type.",
          "Sub-bottom profilers send lower-frequency pulses into the seabed to record sediment layers and the depth to harder material, useful when planning dredging, cable and pipeline routes and marine foundations.",
        ],
        points: [
          "Seabed imaging and obstruction searches",
          "Pipeline and cable route surveys",
          "Sediment layers below the seabed",
          "Input for dredging and foundation design",
        ],
      },
      {
        id: "pre-post-dredging-volume-surveys",
        title: "Pre- & Post-Dredging Volume Surveys",
        paragraphs: [
          "Pre-dredge surveys define the existing seabed and the quantities to remove. Post-dredge surveys confirm that the design depth has been reached and provide the volume for payment.",
          "Both surveys are run on the same control, datum and method, so the comparison is consistent and defensible.",
        ],
        points: [
          "Pre-dredge baseline surveys",
          "Post-dredge acceptance surveys",
          "Volume calculation against design",
          "Consistent control and datum",
        ],
      },
      {
        id: "coastal-shoreline-mapping",
        title: "Coastal & Shoreline Mapping",
        paragraphs: [
          "Shoreline mapping combines nearshore bathymetry with UAV and ground survey of the beach and coastal land, closing the gap between land and water data.",
          "It supports coastal developments, marine structures, erosion monitoring and environmental baselines along the Red Sea and Arabian Gulf coasts.",
        ],
        points: [
          "Seamless land and seabed models",
          "Beach and nearshore profiles",
          "Coastal change monitoring",
          "Input for marine structure design",
        ],
      },
    ],
    technical: {
      title: "Single-beam or multibeam?",
      intro: "The choice depends on what the survey must find and the standard it must meet.",
      table: {
        head: ["", "Single-beam", "Multibeam"],
        rows: [
          ["Coverage", "Depth along each survey line", "Full swath across the track"],
          ["Best for", "Channels, reservoirs, routine checks", "Berths, structures, full seabed models"],
          ["Feature detection", "Limited between lines", "Small features and slopes resolved"],
          ["Typical platforms", "Small vessel or USV", "Survey vessel or larger USV"],
        ],
      },
      notes: [
        "The survey standard, such as an IHO S-44 order or the client's specification, and the vertical datum are agreed at scoping, as they decide line spacing, coverage and corrections.",
      ],
    },
    workflow: {
      title: "How a hydrographic survey is delivered",
      intro: "Planned for the water, the depth range and the standard required.",
      steps: [
        { title: "Scope and standard", text: "Area, depths, survey standard, datum and outputs are agreed, with marine permits and access." },
        { title: "Control and calibration", text: "Shore control and tide observation are set up, and the system is calibrated with sound velocity measured." },
        { title: "Acquisition", text: "Survey lines are run by vessel or USV, with coverage monitored in real time." },
        { title: "Processing and QA/QC", text: "Soundings are corrected, cleaned and checked using cross-lines before the surface is built." },
        { title: "Charting and reporting", text: "Bathymetric charts, models and volumes are issued with a survey report." },
      ],
    },
    deliverables: {
      title: "Hydrographic survey deliverables",
      intro: "Delivered on the agreed datum, ready for design, dredging and records.",
      table: {
        head: DELIVERABLE_HEAD,
        rows: [
          ["Bathymetric chart with soundings and depth contours", "DWG, PDF", "Design, navigation and records"],
          ["Seabed surface model", "XYZ, GeoTIFF, LandXML", "Modelling and volume calculation"],
          ["Dredging volume report", "PDF, XLSX", "Quantities and payment"],
          ["Side-scan sonar mosaic and contacts", "GeoTIFF, PDF", "Obstruction and debris surveys"],
          ["Sub-bottom profiles", "PDF, SEG-Y", "Sediment and dredging assessment"],
          ["Combined land and seabed model", "DWG, LAS, GeoTIFF", "Coastal design"],
        ],
      },
    },
    industries: ["marine", "oil-gas", "utilities-power", "construction", "government"],
    scope: {
      title: "Hydrographic survey scope for your RFQ",
      intro: "Copy this outline into your enquiry or tender and complete the blanks.",
      lines: [
        "Bathymetric survey of ______ (location), area ______ km² or ______ ha, depth range ______ m.",
        "Method: single-beam / multibeam / USV, with side-scan sonar or sub-bottom profiling if required.",
        "Survey standard ______ and vertical datum ______; horizontal coordinate system ______.",
        "Deliverables: bathymetric chart, seabed model, volumes and survey report.",
        "Pre- and post-dredge surveys to use the same control and method.",
        "Bidder to obtain marine permits and comply with port or site requirements.",
      ],
    },
    needs: {
      title: "Request a hydrographic survey quotation",
      intro: "These details let us choose the vessel, sensors and programme.",
      items: [
        "Location and survey area (KML or coordinates)",
        "Approximate depth range",
        "Purpose: design, dredging, monitoring or inspection",
        "Survey standard, datum and deliverables",
        "Port or marine access requirements",
      ],
    },
    faqTitle: "Hydrographic survey questions",
    faqs: [
      { q: "What is the difference between bathymetric and hydrographic surveys?", a: "Bathymetry is the measurement of water depth. A hydrographic survey is broader and can include bathymetry, tides, seabed features, sonar imaging and shoreline mapping." },
      { q: "When is multibeam needed instead of single-beam?", a: "When the survey must show the complete seabed, such as at berths, structures and channels where small features matter. Single-beam suits line surveys of channels and reservoirs." },
      { q: "What is a USV survey?", a: "An unmanned surface vessel is a small remotely controlled boat carrying the echo sounder and GNSS. It works in shallow or confined water where a crewed boat is impractical." },
      { q: "How are dredging volumes calculated?", a: "The pre-dredge seabed surface is compared with the design surface or the post-dredge survey to calculate the volume removed." },
      { q: "Which datum do you use?", a: "The datum the project requires, such as chart datum or a land levelling datum, with the relationship between them documented." },
    ],
    regionsTitle: "Hydrographic surveys on Saudi coasts and inland waters",
    regionsText:
      "Bathymetric and hydrographic surveys along the Red Sea at Jeddah, Yanbu, Rabigh, Jazan and the Tabuk coast, on the Arabian Gulf at Dammam, Al Khobar, Jubail and Ras Tanura, and on reservoirs and lakes inland.",
  },

  /* ------------------------------------------------------------------ 06 */
  {
    key: "geospatial",
    number: "06",
    name: "Geospatial Processing & Deliverables",
    navText: "CAD and Civil 3D drafting, point cloud to BIM and GIS integration",
    summary:
      "Survey data turned into CAD and Civil 3D drawings, point cloud and BIM models and GIS datasets, in the coordinate systems and standards you specify.",
    metaTitle: "Geospatial Processing, CAD & GIS in Saudi Arabia",
    metaDescription:
      "Survey data processing in Saudi Arabia: CAD and Civil 3D drafting, point cloud and BIM modelling, and GIS mapping and integration from survey, scan and drone data.",
    h1: "Geospatial Processing, CAD, BIM & GIS Services in Saudi Arabia",
    lede:
      "Survey data becomes useful when it reaches the software your team works in. We process survey, laser scanning, drone and hydrographic data into CAD and Civil 3D drawings, point cloud and BIM models, and GIS datasets that follow your standards and coordinate system.",
    facts: [
      { label: "Software outputs", value: "AutoCAD, Civil 3D, Revit, GIS platforms" },
      { label: "Inputs", value: "Survey, point cloud, drone, GPR and bathymetric data" },
      { label: "Formats", value: "DWG, DXF, LandXML, RVT, IFC, SHP, GeoTIFF" },
      { label: "To quote", value: "Data, standard, deliverables and deadline" },
    ],
    overview: {
      title: "From raw data to engineering deliverables",
      paragraphs: [
        "Field data on its own does not help a designer. Points must become surfaces, linework and attributes, organised in layers and named to the project standard, and placed in the right coordinate system.",
        "TERREN's processing team turns TERREN survey data, and suitable data from other sources, into deliverables ready for design, BIM coordination and asset management. Inputs are checked before processing, so problems in the source data are found early.",
        "Drawings follow your CAD standard, title blocks and layer conventions. GIS data is structured with the attributes your asset or planning team needs.",
      ],
    },
    capabilitiesTitle: "Geospatial processing capabilities",
    capabilitiesIntro: "Three deliverable streams from one checked dataset.",
    capabilities: [
      {
        id: "cad-civil-3d-drafting",
        title: "CAD & Civil 3D Drafting",
        paragraphs: [
          "Topographic plans, utility plans and as-built drawings are drafted in AutoCAD and Civil 3D to the client's standards. Civil 3D surfaces, alignments, profiles and sections are built so design teams can use them directly.",
          "Drawing sets include layers, annotation, grids, legends and title blocks to the project requirements, with surfaces exported in LandXML where needed.",
        ],
        points: [
          "Topographic and as-built drawings",
          "Civil 3D surfaces, alignments and sections",
          "Drafting to client CAD standards",
          "LandXML, DWG and DXF exports",
        ],
      },
      {
        id: "point-cloud-bim-modeling",
        title: "Point Cloud & BIM Modeling",
        paragraphs: [
          "Point clouds from laser scanning, LiDAR and photogrammetry are cleaned, classified, segmented and prepared for use in design software, or modelled into BIM.",
          "Point cloud to BIM modelling in Revit or IFC follows the element categories and detail agreed in the modelling scope, with deviation checks against the cloud.",
        ],
        points: [
          "Point cloud cleaning and classification",
          "Registration checks and segmentation",
          "BIM modelling in Revit and IFC",
          "Model-to-cloud deviation checks",
        ],
      },
      {
        id: "gis-mapping-integration",
        title: "GIS Mapping & Integration",
        paragraphs: [
          "Survey, drone, utility and bathymetric data are structured as GIS layers with consistent attributes, coordinate systems and metadata, ready to load into enterprise GIS and asset systems.",
          "GIS integration brings orthomosaics, elevation models and survey linework together in one geodatabase or GeoPackage for planning, operations and asset management.",
        ],
        points: [
          "Attributed GIS layers",
          "Orthomosaic and elevation rasters",
          "Coordinate system transformations",
          "Geodatabase and GeoPackage delivery",
        ],
      },
    ],
    technical: {
      title: "Data formats and coordinate systems",
      intro: "Delivered in the formats and reference systems your project specifies.",
      table: {
        head: ["Data", "Common formats", "Notes"],
        rows: [
          ["CAD drawings", "DWG, DXF, PDF", "Layers and annotation to client standard"],
          ["Surfaces and alignments", "LandXML, Civil 3D DWG", "Ready for road and grading design"],
          ["Point clouds", "LAS, LAZ, E57, RCP", "Classified or segmented as required"],
          ["BIM models", "RVT, IFC", "Element categories agreed in the scope"],
          ["GIS vector data", "SHP, GeoPackage, File Geodatabase", "Attributes and metadata included"],
          ["Rasters", "GeoTIFF, ECW", "Orthomosaics and elevation models"],
          ["Coordinate lists", "XYZ, CSV", "With coordinate system stated"],
        ],
      },
      notes: [
        "Coordinate systems include the Saudi national reference frame (KSA-GRF17), UTM zones and project grids. Any transformation is documented with its parameters.",
      ],
    },
    workflow: {
      title: "How processing work is delivered",
      intro: "Every input is checked before anything is drafted or modelled.",
      steps: [
        { title: "Data and standards review", text: "Source data, coordinate system and CAD, BIM or GIS standards are reviewed and gaps raised." },
        { title: "Processing", text: "Point clouds, surfaces and imagery are processed and classified." },
        { title: "Drafting and modelling", text: "Drawings, models and GIS layers are built to the agreed standard." },
        { title: "QA/QC", text: "Outputs are checked against the source data and the deliverable checklist." },
        { title: "Delivery", text: "Files are issued in the agreed formats and folder structure." },
      ],
    },
    deliverables: {
      title: "Geospatial processing deliverables",
      intro: "Ready to open in the software your team already uses.",
      table: {
        head: DELIVERABLE_HEAD,
        rows: [
          ["Topographic and as-built drawings", "DWG, DXF, PDF", "Design base and records"],
          ["Civil 3D surfaces, profiles and sections", "DWG, LandXML", "Road, drainage and grading design"],
          ["Classified point clouds", "LAS, LAZ, E57, RCP", "Design and modelling"],
          ["BIM models", "RVT, IFC", "Coordination and facility records"],
          ["GIS datasets", "SHP, GeoPackage, GDB", "Asset management and planning"],
          ["Raster mapping", "GeoTIFF, ECW", "Base maps and analysis"],
        ],
      },
    },
    industries: ["construction", "transport", "utilities-power", "oil-gas", "industrial", "government"],
    scope: {
      title: "Processing scope for your RFQ",
      intro: "Copy this outline into your enquiry and complete the blanks.",
      lines: [
        "Processing of ______ data (survey / point cloud / drone / GPR / bathymetric), approximate size ______.",
        "Coordinate system ______ and vertical datum ______.",
        "Deliverables: ______ (CAD drawings, Civil 3D surfaces, BIM model, GIS layers).",
        "Standard: client CAD / BIM / GIS standard ______ to be provided.",
        "Required by ______.",
      ],
    },
    needs: {
      title: "Request a processing quotation",
      intro: "Share a sample of the data if you can.",
      items: [
        "Type and size of the source data",
        "Coordinate system and datum",
        "Deliverables and software version",
        "CAD, BIM or GIS standard to follow",
        "Deadline",
      ],
    },
    faqTitle: "Geospatial processing questions",
    faqs: [
      { q: "Can you process data captured by others?", a: "Yes, where the data is suitable. Inputs are reviewed first, and any limits on accuracy or coverage are reported before processing starts." },
      { q: "Do you draft to our CAD standard?", a: "Yes. Send your CAD standard, title block and layer conventions, and drawings will be produced to match." },
      { q: "Which BIM formats do you deliver?", a: "Revit (RVT) and IFC, with the element categories and level of detail agreed in the modelling scope." },
      { q: "Can you deliver survey data into our GIS?", a: "Yes. Data is delivered as attributed layers in SHP, GeoPackage or a file geodatabase, in your coordinate system." },
    ],
    regionsTitle: "Geospatial services for projects across Saudi Arabia",
    regionsText:
      "CAD, BIM and GIS processing for survey projects in Riyadh, the Eastern Province, Makkah and Jeddah, Madinah, Tabuk, Asir and every region of the Kingdom.",
  },
];
