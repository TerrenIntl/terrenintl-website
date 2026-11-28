import type { ReactNode } from "react";
import RootDocument from "@/components/RootDocument";
import { en } from "@/content/en";
import { rootMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata = rootMetadata(en);

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootDocument content={en}>{children}</RootDocument>;
}
