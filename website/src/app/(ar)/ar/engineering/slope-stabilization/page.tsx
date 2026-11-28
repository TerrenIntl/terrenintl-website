import { ar } from "@/content/ar";
import { SERVICE_PATHS, SHARE_IMAGES } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import ServiceView from "@/views/ServiceView";

const service = ar.services.find((item) => item.key === "slope")!;

export const metadata = pageMetadata(
  ar,
  SERVICE_PATHS.slope,
  service.metaTitle,
  service.metaDescription,
  SHARE_IMAGES.slope
);

export default function Page() {
  return <ServiceView content={ar} serviceKey="slope" />;
}
