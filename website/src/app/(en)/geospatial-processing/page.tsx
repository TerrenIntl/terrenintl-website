import { en } from "@/content/en";
import { SERVICE_PATHS, SHARE_IMAGES } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import ServiceView from "@/views/ServiceView";

const service = en.services.find((item) => item.key === "geospatial")!;

export const metadata = pageMetadata(
  en,
  SERVICE_PATHS.geospatial,
  service.metaTitle,
  service.metaDescription,
  SHARE_IMAGES.geospatial
);

export default function Page() {
  return <ServiceView content={en} serviceKey="geospatial" />;
}