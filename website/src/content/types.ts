export type Locale = "en" | "ar";

/** The six service families the site is built around. */
export type ServiceKey = "topographic" | "uav" | "scanning" | "gpr" | "hydrographic" | "geospatial";

export type IndustryId =
  | "oil-gas"
  | "utilities-power"
  | "transport"
  | "construction"
  | "industrial"
  | "mining"
  | "marine"
  | "government";

export type TitledText = { title: string; text: string };

export type Table = { head: string[]; rows: string[][] };

export type Faq = { q: string; a: string };

/** One capability inside a service family, e.g. "Aerial & Drone LiDAR Mapping". */
export type Capability = {
  id: string;
  title: string;
  paragraphs: string[];
  points: string[];
};

export type Service = {
  key: ServiceKey;
  /** Two-digit family number shown on cards, e.g. "01". */
  number: string;
  name: string;
  /** One line for the services menu. */
  navText: string;
  /** Short technical explanation for cards. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  image?: { src: string; alt: string };
  facts: { label: string; value: string }[];
  overview: { title: string; paragraphs: string[] };
  capabilitiesTitle: string;
  capabilitiesIntro: string;
  capabilities: Capability[];
  technical?: { title: string; intro: string; table: Table; notes: string[] };
  workflow: { title: string; intro: string; steps: TitledText[] };
  deliverables: { title: string; intro: string; table: Table };
  industries: IndustryId[];
  scope: { title: string; intro: string; lines: string[] };
  needs: { title: string; intro: string; items: string[] };
  faqTitle: string;
  faqs: Faq[];
  regionsTitle: string;
  regionsText: string;
};

export type Industry = {
  id: IndustryId;
  name: string;
  text: string;
  work: string[];
  services: ServiceKey[];
};

export type LocationSlug = "riyadh" | "eastern-province" | "jeddah";

export type Location = {
  slug: LocationSlug;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  introTitle: string;
  intro: string[];
  cities: string[];
  services: Record<ServiceKey, string>;
  conditionsTitle: string;
  conditions: TitledText[];
  faqTitle: string;
  faqs: Faq[];
};

export type Regions = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  allLink: string;
  detailLabel: string;
  list: {
    id: string;
    name: string;
    cities: string[];
    text: string;
    /** Region with its own detailed page. */
    detail?: LocationSlug;
  }[];
};

export type TerrainStrings = {
  layersLabel: string;
  layers: { surface: string; contours: string; slope: string };
  sectionLabel: string;
  profileTitle: string;
  distance: string;
  elevation: string;
  slopeClasses: string[];
  canvasLabel: string;
  disclaimer: string;
};

export type ThermalStrings = {
  viewLabel: string;
  views: { visual: string; thermal: string };
  thresholdLabel: string;
  findingsTitle: string;
  findings: TitledText[];
  flagged: string;
  arrayLabel: string;
  disclaimer: string;
};

export type Content = {
  locale: Locale;
  brand: string;
  ui: {
    skip: string;
    menu: string;
    close: string;
    mainNav: string;
    home: string;
    services: string;
    allServices: string;
    industries: string;
    locations: string;
    process: string;
    about: string;
    contact: string;
    quote: string;
    switchLanguage: string;
    switchLanguageShort: string;
    whatsappLabel: string;
    whatsappMessage: string;
    logoAlt: string;
    homeAria: string;
    explore: string;
    overview: string;
    onThisPage: string;
    capabilities: string;
    technical: string;
    faqTitle: string;
    otherServices: string;
    jumpWorkflow: string;
    jumpDeliverables: string;
    jumpIndustries: string;
    industriesTitle: string;
    areas: string;
    call: string;
    whatsapp: string;
    copy: string;
    copied: string;
    jumpScope: string;
    jumpFaq: string;
    serviceNo: string;
  };
  cta: { title: string; text: string; primary: string; secondary: string };
  footer: {
    tagline: string;
    summary: string;
    servicesTitle: string;
    companyTitle: string;
    contactTitle: string;
    location: string;
    partOf: string;
    mhzAlt: string;
    rights: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    /** Headline in three parts; the middle part is shown in gold. */
    h1: [string, string, string];
    lede: string;
    primary: string;
    secondary: string;
    domains: TitledText[];
    stats: { value: string; label: string }[];
    servicesEyebrow: string;
    servicesTitle: string;
    servicesIntro: string;
    processEyebrow: string;
    processTitle: string;
    processIntro: string;
    process: (TitledText & { points: string[] })[];
    processLink: string;
    areasEyebrow: string;
    areasTitle: string;
    areasText: string;
    allRegionsTitle: string;
    allRegionsText: string;
    areaTiles: (TitledText & { slug: LocationSlug })[];
    areasNote: string;
    areasNoteCta: string;
    contactEyebrow: string;
    contactTitle: string;
    contactText: string;
    formTitle: string;
    requiredNote: string;
    faqTitle: string;
    faqs: Faq[];
  };
  industries: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lede: string;
    workLabel: string;
    servicesLabel: string;
    list: Industry[];
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lede: string;
    sections: { title: string; paragraphs: string[] }[];
    principlesTitle: string;
    principles: TitledText[];
    disciplinesTitle: string;
    affiliationTitle: string;
    affiliationText: string;
  };
  locations: Location[];
  regions: Regions;
  services: Service[];
  terrain: TerrainStrings;
  thermal: ThermalStrings;
  process: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    lede: string;
    stages: (TitledText & { you: string; we: string })[];
    youLabel: string;
    weLabel: string;
    checklistTitle: string;
    checklistIntro: string;
    safetyTitle: string;
    safety: TitledText[];
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    lede: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    whatsappCta: string;
    tipsTitle: string;
    tips: string[];
    form: {
      name: string;
      namePlaceholder: string;
      company: string;
      companyPlaceholder: string;
      email: string;
      phone: string;
      service: string;
      servicePlaceholder: string;
      general: string;
      region: string;
      regionPlaceholder: string;
      regions: string[];
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      sent: string;
      failed: string;
      subject: string;
    };
  };
};
