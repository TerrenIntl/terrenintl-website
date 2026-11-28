import { en } from "@/content/en";
import { pageMetadata } from "@/lib/metadata";
import RegionsView from "@/views/RegionsView";

export const metadata = pageMetadata(
  en,
  "/locations/",
  en.regions.metaTitle,
  en.regions.metaDescription
);

export default function Page() {
  return <RegionsView content={en} />;
}
