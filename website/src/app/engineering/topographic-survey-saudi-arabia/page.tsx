import type { Metadata } from "next";
import SeoServicePage from "@/components/SeoServicePage";

export const metadata: Metadata = {
  title: "Topographic Survey Services in Saudi Arabia",
  description:
    "Terren provides topographic survey services in Saudi Arabia including UAV survey, RTK and PPK workflows, contours, orthophotos, CAD deliverables, GIS deliverables and road alignment survey support.",
};

const points = [
  {
    title: "UAV Survey",
    text: "Drone-based survey support for faster coverage of large, remote or complex project sites.",
  },
  {
    title: "RTK / PPK Survey",
    text: "Accurate survey workflows to support reliable position, level and site feature data.",
  },
  {
    title: "Ground Survey",
    text: "Ground-based survey methods for detailed site measurement and construction planning.",
  },
  {
    title: "Contours and Terrain Data",
    text: "Contour maps and terrain information prepared to support planning, design and construction.",
  },
  {
    title: "Orthophotos",
    text: "High-resolution site imagery that helps engineering teams review site conditions clearly.",
  },
  {
    title: "CAD / GIS Deliverables",
    text: "Survey outputs prepared for engineering, design, infrastructure and construction teams.",
  },
];

const projectNeeds = [
  "Topographic survey",
  "Drone survey",
  "RTK survey",
  "PPK survey",
  "Road alignment survey",
  "Remote terrain survey",
];

export default function Page() {
  return (
    <SeoServicePage
      theme="engineering"
      label="Engineering & Survey Services"
      title="Topographic Survey Services in Saudi Arabia"
      intro="Terren supports engineering, infrastructure and construction projects with topographic survey services across Saudi Arabia. We help clients understand levels, terrain, existing features and design-ready survey information before construction begins."
      points={points}
      projectNeeds={projectNeeds}
      serviceAreas={["Saudi Arabia", "KSA", "Jubail", "Eastern Province", "Industrial Projects", "Infrastructure Projects"]}
      backHref="/engineering/"
      backLabel="Back to Engineering"
    />
  );
}