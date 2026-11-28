import type { Locale, LocationSlug, ServiceKey } from "./types";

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

export const SERVICE_PATHS: Record<ServiceKey, string> = {
  survey: "/engineering/topographic-survey/",
  thermography: "/engineering/drone-ir-thermography/",
  slope: "/engineering/slope-stabilization/",
};

/** JPG versions used for link previews on social media and chat apps. */
export const SHARE_IMAGES: Record<ServiceKey, string> = {
  survey: "/images/service-topographic-survey.jpg",
  thermography: "/images/service-drone-ir-thermography.jpg",
  slope: "/images/service-slope-stabilization.jpg",
};

export const LOCATION_SLUGS: LocationSlug[] = ["riyadh", "eastern-province", "jeddah"];

export const locationPath = (slug: LocationSlug) => `/locations/${slug}/`;

/** Cities named in structured data for search engines. */
export const SERVICE_CITIES = [
  "Riyadh",
  "Dammam",
  "Al Khobar",
  "Dhahran",
  "Jubail",
  "Jeddah",
  "Yanbu",
  "Taif",
];

export const whatsappUrl = (message: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

/** Turns an English path ("/contact/") into the path for the given language. */
export function localePath(locale: Locale, path: string) {
  return locale === "ar" ? `/ar${path}` : path;
}

export const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap";
