import { ar } from "@/content/ar";
import { pageMetadata } from "@/lib/metadata";
import IndustriesView from "@/views/IndustriesView";

export const metadata = pageMetadata(ar, "/industries/", ar.industries.metaTitle, ar.industries.metaDescription);

export default function Page() {
  return <IndustriesView content={ar} />;
}