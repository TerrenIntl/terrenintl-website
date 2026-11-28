export type Locale = "en" | "ar";

export type ServiceKey = "survey" | "thermography" | "slope";

export type TitledText = { title: string; text: string };

export type Table = { head: string[]; rows: string[][] };

export type Faq = { q: string; a: string };

export type Service = {
  key: ServiceKey;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  h1: string;
  faqTitle: string;
  lede: string;
  summary: string;
  highlights: string[];
  regionsTitle: string;
  regionsText: string;
  facts: { label: string; value: string }[];
  scope: { title: string; intro: string; lines: string[] };
  overview: { title: string; paragraphs: string[] };
  scenarios: { title: string; items: TitledText[] };
  demo: { title: string; text: string };
  method: { title: string; steps: TitledText[] };
  explainer: { title: string; intro: string; table: Table };
  deliverables: { title: string; table: Table };
  needs: { title: string; intro: string; items: string[] };
  usesTitle: string;
  applications: { id: string; title: string; text: string }[];
  faqs: Faq[];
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

export type SlopeStrings = {
  measuresLabel: string;
  measures: { id: SlopeMeasureId; name: string; does: string; suits: string }[];
  doesLabel: string;
  suitsLabel: string;
  diagramLabel: string;
  road: string;
  disclaimer: string;
};

export type SlopeMeasureId =
  | "crest"
  | "mesh"
  | "nails"
  | "shotcrete"
  | "weep"
  | "wall";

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
    process: string;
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
    applications: string;
    faqTitle: string;
    otherServices: string;
    jumpDemo: string;
    jumpMethod: string;
    jumpDeliverables: string;
    areas: string;
    call: string;
    whatsapp: string;
    copy: string;
    copied: string;
    jumpScope: string;
    jumpFaq: string;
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
    kicker: string;
    headline: string;
    lede: string;
    primary: string;
    secondary: string;
    servicesTitle: string;
    servicesIntro: string;
    points: string[];
    formTitle: string;
    deliverTitle: string;
    deliverText: string;
    deliverLink: string;
    processTitle: string;
    processIntro: string;
    processLink: string;
    areasTitle: string;
    areasText: string;
    faqs: Faq[];
  };
  locations: Location[];
  regions: Regions;
  services: Service[];
  terrain: TerrainStrings;
  thermal: ThermalStrings;
  slope: SlopeStrings;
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
      email: string;
      phone: string;
      service: string;
      servicePlaceholder: string;
      general: string;
      message: string;
      submit: string;
      subject: string;
    };
  };
};
