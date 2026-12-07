import { en } from "@/content/en";
import { SERVICE_PATHS, SHARE_IMAGES } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import ServiceView from "@/views/ServiceView";

const service = en.services.find((item) => item.key === "uav")!;

export const metadata = pageMetadata(
  en,
  SERVICE_PATHS.uav,
  service.metaTitle,
  service.metaDescription,
  SHARE_IMAGES.uav
);

export default function Page() {
  return <ServiceView content={en} serviceKey="uav" />;
}