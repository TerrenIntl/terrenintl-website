import { ar } from "@/content/ar";
import { pageMetadata } from "@/lib/metadata";
import RegionsView from "@/views/RegionsView";

export const metadata = pageMetadata(
  ar,
  "/locations/",
  ar.regions.metaTitle,
  ar.regions.metaDescription
);

export default function Page() {
  return <RegionsView content={ar} />;
}
