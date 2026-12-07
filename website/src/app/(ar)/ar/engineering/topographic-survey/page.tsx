import { ar } from "@/content/ar";
import { SERVICE_PATHS, SHARE_IMAGES } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import ServiceView from "@/views/ServiceView";

const service = ar.services.find((item) => item.key === "topographic")!;

export const metadata = pageMetadata(
  ar,
  SERVICE_PATHS.topographic,
  service.metaTitle,
  service.metaDescription,
  SHARE_IMAGES.topographic
);

export default function Page() {
  return <ServiceView content={ar} serviceKey="topographic" />;
}