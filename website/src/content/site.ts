import type { IndustryId, Locale, LocationSlug, ServiceKey } from "./types";

export const SITE_URL = "https://terrenintl.com";

export const CONTACT = {
  email: "info@terrenintl.com",
  phones: [
    { label: "+966 59 199 2865", tel: "+966591992865" },
    { label: "+966 53 185 0685", tel: "+966531850685" },
  ],
  whatsapp: "966591992865",
  formEndpoint: "https://formspree.io/f/xeebbrdr",
  mhzUrl: "https://www.mhzksa.com",
};

export const SERVICE_KEYS: ServiceKey[] = [
  "topographic",
  "uav",
  "scanning",
  "gpr",
  "hydrographic",
  "geospatial",
];

/**
 * English paths of the six service families. The topographic page keeps its
 * original URL so the search ranking it has already earned is not lost.
 */
export const SERVICE_PATHS: Record<ServiceKey, string> = {
  topographic: "/engineering/topographic-survey/",
  uav: "/drone-uav-survey/",
  scanning: "/3d-laser-scanning/",
  gpr: "/gpr-survey/",
  hydrographic: "/bathymetric-hydrographic-survey/",
  geospatial: "/geospatial-processing/",
};

/** Field photograph behind the home page headline. */
export const HERO_PHOTO = {
  src: "/images/topographic-survey-team-saudi-arabia.webp",
  width: 2000,
  height: 1125,
  alt: {
    en: "Surveyor recording topographic survey data with a total station on a project site",
    ar: "مساح يسجل بيانات مسح طبوغرافي بجهاز المحطة المتكاملة في موقع مشروع",
  },
};

/** Photograph for each service card and service page header. */
export const SERVICE_PHOTOS: Partial<Record<ServiceKey, { src: string; alt: Record<Locale, string> }>> = {
  topographic: {
    src: "/images/gnss-topographic-survey-construction-site.webp",
    alt: { en: "GNSS receiver on a tripod for a topographic survey of a construction site", ar: "جهاز GNSS على حامل ثلاثي لمسح طبوغرافي في موقع إنشاء" },
  },
  uav: {
    src: "/images/drone-uav-survey-saudi-arabia.webp",
    alt: { en: "Survey drone in flight", ar: "طائرة مسح مسيّرة أثناء الطيران" },
  },
  scanning: {
    src: "/images/3d-laser-scanning-industrial-plant.webp",
    alt: { en: "Industrial process plant of the kind recorded by 3D laser scanning", ar: "منشأة صناعية من النوع الذي يوثَّق بالمسح الليزري ثلاثي الأبعاد" },
  },
  gpr: {
    src: "/images/gpr-underground-utility-survey.webp",
    alt: { en: "Exposed underground water main and valves in an excavation", ar: "خط مياه رئيسي وصمامات مدفونة ظاهرة في حفرية" },
  },
  hydrographic: {
    src: "/images/bathymetric-hydrographic-survey-port.webp",
    alt: { en: "Aerial view of a container port, berths and navigation channel", ar: "منظر جوي لميناء حاويات وأرصفته وقناته الملاحية" },
  },
};

/** JPG image used for link previews on social media and chat apps. */
export const SHARE_IMAGE = "/images/terren-survey-share.jpg";
export const SHARE_IMAGES: Partial<Record<ServiceKey, string>> = {
  topographic: "/images/service-topographic-survey.jpg",
  uav: "/images/service-drone-ir-thermography.jpg",
};

export const INDUSTRY_IDS: IndustryId[] = [
  "oil-gas",
  "utilities-power",
  "transport",
  "construction",
  "industrial",
  "mining",
  "marine",
  "government",
];

export const LOCATION_SLUGS: LocationSlug[] = ["riyadh", "eastern-province", "jeddah"];

export const locationPath = (slug: LocationSlug) => `/locations/${slug}/`;

/** Cities named in structured data for search engines. */
export const SERVICE_CITIES = [
  "Riyadh",
  "Dammam",
  "Al Khobar",
  "Dhahran",
  "Jubail",
  "Ras Tanura",
  "Jeddah",
  "Makkah",
  "Yanbu",
  "Rabigh",
  "Taif",
  "Madinah",
  "Tabuk",
  "Abha",
  "Jazan",
];

export const whatsappUrl = (message: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

/** Turns an English path ("/contact/") into the path for the given language. */
export function localePath(locale: Locale, path: string) {
  return locale === "ar" ? `/ar${path}` : path;
}

export const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap";
