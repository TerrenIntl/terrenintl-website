import type { Location } from "./types";

export const locationsEn: Location[] = [
  {
    slug: "riyadh",
    name: "Riyadh",
    metaTitle: "Surveying & Topographic Survey Company in Riyadh",
    metaDescription:
      "Topographic and land surveys, drone and LiDAR mapping, 3D laser scanning, GPR utility detection and CAD/GIS processing in Riyadh, Diriyah and Al Kharj.",
    h1: "Surveying and geospatial services in Riyadh",
    lede: "Topographic surveys, drone mapping, laser scanning and GPR utility surveys for development, infrastructure and building projects across the Riyadh region.",
    introTitle: "Survey data for Riyadh projects",
    intro: [
      "Riyadh's development programme puts pressure on early site information. Developers, consultants and contractors need current levels, utility records and as-built data before design and construction can move.",
      "The region combines flat plateau land, wadis and escarpment edges with a dense existing city. One project can need drone mapping of open land, GPR utility detection in streets and laser scanning of existing buildings, all on the same control.",
    ],
    cities: ["Riyadh", "Diriyah", "Al Kharj", "Majmaah and Sudair", "Surrounding project sites"],
    services: {
      topographic: "Topographic, land and boundary surveys for plots, master plans and road corridors, with GNSS control and drone mapping.",
      uav: "Drone surveys for earthwork volumes, progress monitoring and orthomosaics on large construction sites, and solar PV thermography.",
      scanning: "3D laser scanning, measured building surveys and scan to BIM for the renovation and extension of existing buildings.",
      gpr: "GPR utility detection and pre-excavation clearance in built-up areas, plus concrete scanning before coring.",
      hydrographic: "Bathymetric surveys of reservoirs, ponds and water features using USVs.",
      geospatial: "CAD, Civil 3D and GIS deliverables to consultant and authority standards.",
    },
    conditionsTitle: "Local conditions we plan around",
    conditions: [
      { title: "Dust and haze", text: "Dust reduces image quality and visibility. Flight dates follow conditions, and data quality is checked before leaving site." },
      { title: "Summer heat", text: "High temperatures shape working hours, equipment care and the timing of thermal surveys." },
      { title: "Urban airspace", text: "Parts of Riyadh have restricted airspace. GACA approval is confirmed before any flight is scheduled." },
    ],
    faqTitle: "Surveying in Riyadh: questions",
    faqs: [
      { q: "Do you provide topographic surveys for plots in Riyadh?", a: "Yes. Send the plot boundary, coordinate system and required contour interval, and we will confirm the method, programme and price." },
      { q: "Can you locate underground utilities before excavation in Riyadh?", a: "Yes. GPR and electromagnetic locators are used to detect and mark services, which are surveyed and drawn on a utility plan." },
      { q: "Can drones be flown in Riyadh city?", a: "Some areas are restricted. Approvals are checked during scoping, and ground or mobile methods are used where flying is not possible." },
    ],
  },
  {
    slug: "eastern-province",
    name: "Eastern Province",
    metaTitle: "Surveying Company in Dammam, Khobar & Jubail",
    metaDescription:
      "Topographic surveys, plant laser scanning, GPR utility detection, drone inspections and hydrographic surveys in Dammam, Al Khobar, Dhahran, Jubail and Ras Tanura.",
    h1: "Surveying services in Dammam, Al Khobar and Jubail",
    lede: "Land and topographic surveys, industrial laser scanning, utility detection and hydrographic surveys for industrial, energy, port and infrastructure projects in the Eastern Province.",
    introTitle: "Industrial sites need data without disruption",
    intro: [
      "The Eastern Province combines large industrial complexes, ports and fast-growing cities. Plant modifications need accurate as-built data, excavations need utility clearance and marine works need seabed data.",
      "Much of the coast is low, flat sabkha ground where small level differences decide drainage, and where saline soils limit how deep GPR can see. Survey methods are chosen with these conditions in mind.",
    ],
    cities: ["Dammam", "Al Khobar", "Dhahran", "Jubail", "Ras Tanura", "Al Ahsa"],
    services: {
      topographic: "Topographic and land surveys for industrial plots, pipeline corridors, laydown areas and coastal developments.",
      uav: "Drone inspections and thermal imaging of plant, tanks and structures; volumes and progress mapping.",
      scanning: "Industrial plant, refinery and pipe rack laser scanning for brownfield and tie-in projects.",
      gpr: "Utility detection and pre-excavation clearance inside industrial areas, with ground conditions assessed first.",
      hydrographic: "Bathymetric and hydrographic surveys for ports, jetties, intakes and coastal works on the Arabian Gulf.",
      geospatial: "Plant as-built models, CAD drawings and GIS data for operators and engineering contractors.",
    },
    conditionsTitle: "Local conditions we plan around",
    conditions: [
      { title: "Industrial permits", text: "Operating sites have their own permit-to-work, gas testing and hazardous-area rules. They are built into the plan from the start." },
      { title: "Sabkha and saline ground", text: "Saline soils reduce GPR penetration and flat ground needs careful level control. Methods are adjusted to suit." },
      { title: "Coastal humidity and wind", text: "Haze, humidity and shamal winds affect flying, scanning and marine survey windows." },
    ],
    faqTitle: "Surveying in the Eastern Province: questions",
    faqs: [
      { q: "Can you scan inside operating plants in Jubail?", a: "Access depends on the operator's approvals. Share the permit, induction and area classification requirements at scoping so the work can be planned." },
      { q: "Does GPR work in sabkha ground?", a: "Saline, wet ground reduces GPR depth. It is assessed at scoping, and electromagnetic location, records and trial pits are used alongside GPR." },
      { q: "Do you carry out bathymetric surveys on the Gulf coast?", a: "Yes, for ports, jetties, intakes and coastal works, subject to port and marine permits." },
    ],
  },
  {
    slug: "jeddah",
    name: "Jeddah and Yanbu",
    metaTitle: "Surveying Company in Jeddah, Yanbu & Makkah",
    metaDescription:
      "Topographic and LiDAR surveys, Red Sea hydrographic surveys, laser scanning and GPR utility detection in Jeddah, Makkah, Yanbu, Rabigh and Taif.",
    h1: "Surveying services in Jeddah, Makkah and Yanbu",
    lede: "Topographic, LiDAR, laser scanning, utility and hydrographic surveys for coastal, urban, industrial and mountain projects in the western region.",
    introTitle: "Coast, city and mountains in one region",
    intro: [
      "The western region runs from the Red Sea coast, through dense cities, into the Hejaz mountains. Coastal projects need seabed and shoreline data, urban projects need utility and building records, and mountain roads need terrain data in steep ground.",
      "Drone LiDAR and UAV photogrammetry capture steep and inaccessible terrain safely, while hydrographic surveys and laser scanning support the region's ports and industrial cities.",
    ],
    cities: ["Jeddah", "Makkah", "Yanbu", "Rabigh", "Taif"],
    services: {
      topographic: "Topographic and land surveys of coastal plots, urban sites, wadi crossings and mountain road corridors.",
      uav: "Drone mapping, volumes and inspections for construction, industrial and energy sites.",
      scanning: "Laser scanning and scan to BIM for buildings in Jeddah and Makkah, and plant scanning in Yanbu and Rabigh.",
      gpr: "Utility detection and pre-excavation clearance for urban and industrial works.",
      hydrographic: "Bathymetric surveys, dredging surveys and shoreline mapping on the Red Sea coast.",
      geospatial: "CAD, BIM and GIS deliverables for consultants, contractors and asset owners.",
    },
    conditionsTitle: "Local conditions we plan around",
    conditions: [
      { title: "Steep terrain", text: "Mountain corridors are captured by drone LiDAR and photogrammetry to avoid unsafe access on foot." },
      { title: "Intense rainfall", text: "Short, heavy storms change wadis and drainage paths, so surveys record current drainage features." },
      { title: "Marine conditions", text: "Wind, waves and tides set the windows for Red Sea hydrographic work." },
    ],
    faqTitle: "Surveying in the western region: questions",
    faqs: [
      { q: "Do you carry out hydrographic surveys in Jeddah?", a: "Yes. Single-beam, multibeam and USV surveys are planned for ports, marinas and coastal projects, subject to marine permits." },
      { q: "Can steep mountain terrain be surveyed without climbing?", a: "Drone LiDAR and photogrammetry capture steep faces and slopes from the air, with ground control placed at safe locations." },
      { q: "Do you cover Yanbu and Rabigh industrial sites?", a: "Yes. Laser scanning, utility detection and topographic surveys are planned to the site operator's permit and safety rules." },
    ],
  },
];
