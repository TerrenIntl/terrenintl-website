import { en } from "@/content/en";
import { pageMetadata } from "@/lib/metadata";
import IndustriesView from "@/views/IndustriesView";

export const metadata = pageMetadata(en, "/industries/", en.industries.metaTitle, en.industries.metaDescription);

export default function Page() {
  return <IndustriesView content={en} />;
}