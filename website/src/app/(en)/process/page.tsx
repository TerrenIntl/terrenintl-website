import { en } from "@/content/en";
import { pageMetadata } from "@/lib/metadata";
import ProcessView from "@/views/ProcessView";

export const metadata = pageMetadata(en, "/process/", en.process.metaTitle, en.process.metaDescription);

export default function Page() {
  return <ProcessView content={en} />;
}
