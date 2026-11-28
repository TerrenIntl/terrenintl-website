import { ar } from "@/content/ar";
import { LOCATION_SLUGS, locationPath } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import LocationView from "@/views/LocationView";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCATION_SLUGS.map((slug) => ({ slug }));
}

const find = (slug: string) => ar.locations.find((item) => item.slug === slug)!;

export async function generateMetadata({ params }: Props) {
  const location = find((await params).slug);
  return pageMetadata(ar, locationPath(location.slug), location.metaTitle, location.metaDescription);
}

export default async function Page({ params }: Props) {
  return <LocationView content={ar} location={find((await params).slug)} />;
}
