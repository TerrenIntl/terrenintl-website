import { ar } from "@/content/ar";
import { pageMetadata } from "@/lib/metadata";
import AboutView from "@/views/AboutView";

export const metadata = pageMetadata(ar, "/about/", ar.about.metaTitle, ar.about.metaDescription);

export default function Page() {
  return <AboutView content={ar} />;
}