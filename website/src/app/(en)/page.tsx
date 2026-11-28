import { en } from "@/content/en";
import { pageMetadata } from "@/lib/metadata";
import HomeView from "@/views/HomeView";

export const metadata = pageMetadata(en, "/", en.home.metaTitle, en.home.metaDescription);

export default function Page() {
  return <HomeView content={en} />;
}
