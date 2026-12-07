import type { MetadataRoute } from "next";
import { LOCATION_SLUGS, SERVICE_KEYS, SERVICE_PATHS, SITE_URL, localePath, locationPath } from "@/content/site";

export const dynamic = "force-static";

/** Every page in both languages, each pointing to its translation. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths: [string, number][] = [
    ["/", 1],
    ...SERVICE_KEYS.map((key): [string, number] => [SERVICE_PATHS[key], 0.9]),
    ["/industries/", 0.8],
    ["/locations/", 0.8],
    ...LOCATION_SLUGS.map((slug): [string, number] => [locationPath(slug), 0.8]),
    ["/contact/", 0.7],
    ["/about/", 0.6],
    ["/process/", 0.6],
  ];
  const lastModified = new Date();

  return paths.flatMap(([path, priority]) =>
    (["en", "ar"] as const).map((locale) => ({
      url: `${SITE_URL}${localePath(locale, path)}`,
      lastModified,
      priority,
      alternates: {
        languages: {
          en: `${SITE_URL}${path}`,
          ar: `${SITE_URL}${localePath("ar", path)}`,
          "x-default": `${SITE_URL}${path}`,
        },
      },
    }))
  );
}
