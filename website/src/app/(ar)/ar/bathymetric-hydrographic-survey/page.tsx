import { ar } from "@/content/ar";
import { SERVICE_PATHS, SHARE_IMAGES } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import ServiceView from "@/views/ServiceView";

const service = ar.services.find((item) => item.key === "hydrographic")!;

export const metadata = pageMetadata(
  ar,
  SERVICE_PATHS.hydrographic,
  service.metaTitle,
  service.metaDescription,
  SHARE_IMAGES.hydrographic
);

export default function Page() {
  return <ServiceView content={ar} serviceKey="hydrographic" />;
}