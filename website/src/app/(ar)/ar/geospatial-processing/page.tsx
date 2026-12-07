import { ar } from "@/content/ar";
import { SERVICE_PATHS, SHARE_IMAGES } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import ServiceView from "@/views/ServiceView";

const service = ar.services.find((item) => item.key === "geospatial")!;

export const metadata = pageMetadata(
  ar,
  SERVICE_PATHS.geospatial,
  service.metaTitle,
  service.metaDescription,
  SHARE_IMAGES.geospatial
);

export default function Page() {
  return <ServiceView content={ar} serviceKey="geospatial" />;
}