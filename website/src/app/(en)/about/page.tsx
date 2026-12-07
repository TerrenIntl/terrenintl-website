import { en } from "@/content/en";
import { pageMetadata } from "@/lib/metadata";
import AboutView from "@/views/AboutView";

export const metadata = pageMetadata(en, "/about/", en.about.metaTitle, en.about.metaDescription);

export default function Page() {
  return <AboutView content={en} />;
}