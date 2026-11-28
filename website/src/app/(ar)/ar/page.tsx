import { ar } from "@/content/ar";
import { pageMetadata } from "@/lib/metadata";
import HomeView from "@/views/HomeView";

export const metadata = pageMetadata(ar, "/", ar.home.metaTitle, ar.home.metaDescription);

export default function Page() {
  return <HomeView content={ar} />;
}
