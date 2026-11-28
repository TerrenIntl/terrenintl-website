import type { ReactNode } from "react";
import RootDocument from "@/components/RootDocument";
import { ar } from "@/content/ar";
import { rootMetadata } from "@/lib/metadata";
import "../../globals.css";

export const metadata = rootMetadata(ar);

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootDocument content={ar}>{children}</RootDocument>;
}
