import { CONTACT, SERVICE_CITIES, SITE_URL } from "@/content/site";
import { regionsEn } from "@/content/regions.en";
import type { Faq } from "@/content/types";

/* Structured data (schema.org) that helps search engines understand each page. */

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const areaServed = [
  { "@type": "Country", name: "Saudi Arabia" },
  ...regionsEn.list.map((region) => ({ "@type": "AdministrativeArea", name: region.name })),
  ...SERVICE_CITIES.map((name) => ({ "@type": "City", name })),
];

export function organizationSchema(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Terren",
    alternateName: ["Terren International", "تيرين"],
    url: SITE_URL,
    logo: `${SITE_URL}/images/terren-logo.png`,
    image: `${SITE_URL}/images/service-topographic-survey.jpg`,
    email: CONTACT.email,
    telephone: CONTACT.phones[0].tel,
    address: { "@type": "PostalAddress", addressCountry: "SA" },
    areaServed,
    knowsAbout: [
      "Topographic survey",
      "Topography survey",
      "Topographical survey",
      "Contour survey",
      "Land survey",
      "Drone survey",
      "Infrared thermography inspection",
      "Thermal imaging inspection",
      "Solar panel thermography",
      "Slope stabilization",
      "Slope protection",
      "Rockfall protection",
    ],
    contactPoint: CONTACT.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.tel,
      contactType: "sales",
      areaServed: "SA",
      availableLanguage: ["Arabic", "English"],
    })),
    description,
  };
}

export function serviceSchema(service: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  cities?: string[];
  uses?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    ...(service.uses && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: service.serviceType,
        itemListElement: service.uses.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    }),
    url: `${SITE_URL}${service.path}`,
    provider: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "Terren", url: SITE_URL },
    areaServed: service.cities
      ? service.cities.map((name) => ({ "@type": "Place", name }))
      : areaServed,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}
