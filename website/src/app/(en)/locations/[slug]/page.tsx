import { en } from "@/content/en";
import { LOCATION_SLUGS, locationPath } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import LocationView from "@/views/LocationView";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCATION_SLUGS.map((slug) => ({ slug }));
}

const find = (slug: string) => en.locations.find((item) => item.slug === slug)!;

export async function generateMetadata({ params }: Props) {
  const location = find((await params).slug);
  return pageMetadata(en, locationPath(location.slug), location.metaTitle, location.metaDescription);
}

export default async function Page({ params }: Props) {
  return <LocationView content={en} location={find((await params).slug)} />;
}
