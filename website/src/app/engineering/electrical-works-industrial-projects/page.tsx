import type { Metadata } from "next";
import SeoServicePage from "@/components/SeoServicePage";

export const metadata: Metadata = {
  title: "Electrical Works for Industrial Projects in Saudi Arabia",
  description:
    "Terren supports industrial projects with electrical works including cable laying, cable tray works, panel installation, earthing, lighting works, testing and maintenance support.",
};

const points = [
  {
    title: "Panel Installation",
    text: "Electrical panel installation support for industrial, construction and facility requirements.",
  },
  {
    title: "Cable Laying",
    text: "Cable laying and pulling works for project electrical systems and site requirements.",
  },
  {
    title: "Cable Tray Works",
    text: "Cable tray, ladder and support works for organized electrical installation.",
  },
  {
    title: "Earthing Works",
    text: "Earthing and grounding support for safe electrical systems and site installations.",
  },
  {
    title: "Lighting Works",
    text: "Lighting installation and site electrical support for facilities and project areas.",
  },
  {
    title: "Testing and Maintenance",
    text: "Electrical testing and maintenance support for ongoing project and plant requirements.",
  },
];

const projectNeeds = [
  "Electrical works Saudi Arabia",
  "Industrial electrical works",
  "Cable tray works",
  "Panel installation",
  "Earthing works",
  "Electrical maintenance",
];

export default function Page() {
  return (
    <SeoServicePage
      theme="engineering"
      label="Electrical Works"
      title="Electrical Works for Industrial Projects in Saudi Arabia"
      intro="Terren supports industrial and construction projects with electrical works across Saudi Arabia. Services can include cable works, tray works, panel installation, earthing, lighting, testing and maintenance support."
      points={points}
      projectNeeds={projectNeeds}
      serviceAreas={["Saudi Arabia", "KSA", "Jubail", "Eastern Province", "Industrial Projects", "Plant Support"]}
      backHref="/engineering/"
      backLabel="Back to Engineering"
    />
  );
}