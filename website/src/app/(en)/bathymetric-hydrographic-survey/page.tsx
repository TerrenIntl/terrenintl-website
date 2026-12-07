import { en } from "@/content/en";
import { SERVICE_PATHS, SHARE_IMAGES } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import ServiceView from "@/views/ServiceView";

const service = en.services.find((item) => item.key === "hydrographic")!;

export const metadata = pageMetadata(
  en,
  SERVICE_PATHS.hydrographic,
  service.metaTitle,
  service.metaDescription,
  SHARE_IMAGES.hydrographic
);

export default function Page() {
  return <ServiceView content={en} serviceKey="hydrographic" />;
}