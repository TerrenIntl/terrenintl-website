import { en } from "@/content/en";
import { SERVICE_PATHS, SHARE_IMAGES } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import ServiceView from "@/views/ServiceView";

const service = en.services.find((item) => item.key === "survey")!;

export const metadata = pageMetadata(
  en,
  SERVICE_PATHS.survey,
  service.metaTitle,
  service.metaDescription,
  SHARE_IMAGES.survey
);

export default function Page() {
  return <ServiceView content={en} serviceKey="survey" />;
}
