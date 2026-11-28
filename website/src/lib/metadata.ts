import type { Metadata } from "next";
import { SHARE_IMAGES, SITE_URL, localePath } from "@/content/site";
import type { Content } from "@/content/types";

export function rootMetadata(content: Content): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: content.home.metaTitle, template: `%s | ${content.brand}` },
    description: content.home.metaDescription,
    robots: { index: true, follow: true },
  };
}

/** Canonical, language alternates and share cards for one page. `path` is the English path. */
export function pageMetadata(
  content: Content,
  path: string,
  title: string,
  description: string,
  image = SHARE_IMAGES.survey
): Metadata {
  const { locale, brand } = content;
  const url = `${SITE_URL}${localePath(locale, path)}`;
  const fullTitle = path === "/" ? title : `${title} | ${brand}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_URL}${path}`,
        ar: `${SITE_URL}${localePath("ar", path)}`,
        "x-default": `${SITE_URL}${path}`,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "Terren",
      type: "website",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
