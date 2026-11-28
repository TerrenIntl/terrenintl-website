import { ar } from "@/content/ar";
import { pageMetadata } from "@/lib/metadata";
import ProcessView from "@/views/ProcessView";

export const metadata = pageMetadata(ar, "/process/", ar.process.metaTitle, ar.process.metaDescription);

export default function Page() {
  return <ProcessView content={ar} />;
}
