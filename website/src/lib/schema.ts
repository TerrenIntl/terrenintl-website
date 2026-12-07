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
    "@type": "ProfessionalService",
    "@id": ORGANIZATION_ID,
    name: "TERREN",
    alternateName: ["Terren", "Terren International", "تيرين"],
    slogan: "Surveying • Reality Capture • Geospatial",
    url: SITE_URL,
    logo: `${SITE_URL}/images/terren-logo.png`,
    image: `${SITE_URL}/images/service-topographic-survey.jpg`,
    email: CONTACT.email,
    telephone: CONTACT.phones[0].tel,
    address: { "@type": "PostalAddress", addressCountry: "SA" },
    areaServed,
    parentOrganization: { "@type": "Organization", name: "MHZ Construction Company", url: CONTACT.mhzUrl },
    knowsAbout: [
      "Land surveying",
      "Topographic survey",
      "Engineering survey",
      "Geodetic control survey",
      "Boundary survey",
      "Corridor and route survey",
      "GNSS RTK and PPK survey",
      "Drone survey",
      "UAV mapping and photogrammetry",
      "LiDAR survey",
      "Mobile mapping",
      "SLAM mapping",
      "Stockpile volume survey",
      "Drone thermal imaging inspection",
      "3D laser scanning",
      "Reality capture",
      "Scan to BIM",
      "Point cloud survey",
      "Ground penetrating radar (GPR) survey",
      "Underground utility detection",
      "Bathymetric survey",
      "Hydrographic survey",
      "GIS mapping",
      "CAD and Civil 3D drafting",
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
  offers?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    ...(service.offers && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: service.serviceType,
        itemListElement: service.offers.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    }),
    url: `${SITE_URL}${service.path}`,
    provider: { "@type": "ProfessionalService", "@id": ORGANIZATION_ID, name: "TERREN", url: SITE_URL },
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
