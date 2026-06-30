import type { Metadata } from "next";
import SeoServicePage from "@/components/SeoServicePage";

export const metadata: Metadata = {
  title: "Interior Design & Fit-Out Company in Saudi Arabia",
  description:
    "Terren provides interior design, 3D visualization, fit-out works, shop drawings, gypsum decor and VR walkthrough services for residential and commercial spaces in Saudi Arabia.",
};

const points = [
  {
    title: "Concept Design",
    text: "Space planning, mood boards, material direction and visual design language before physical work begins.",
  },
  {
    title: "3D Visualization",
    text: "Photorealistic views that clarify ambience, proportions, lighting, finishes and furniture placement.",
  },
  {
    title: "Fit-Out Works",
    text: "Execution coordination for ceilings, partitions, joinery, cladding, flooring, wall finishes and final delivery.",
  },
  {
    title: "Shop Drawings",
    text: "Plans, elevations, dimensions and technical details prepared for site teams and fit-out coordination.",
  },
  {
    title: "Gypsum & Decor",
    text: "Classical and modern gypsum works, decorative wall panels, mouldings and ceiling features.",
  },
  {
    title: "VR Walkthrough",
    text: "360-degree review that helps clients experience the space before site execution.",
  },
];

const projectNeeds = [
  "Residential interior design",
  "Commercial interior design",
  "Villa and apartment fit-out",
  "Office and showroom fit-out",
  "3D render approvals",
  "Material and lighting coordination",
];

export default function Page() {
  return (
    <SeoServicePage
      theme="interior"
      label="Interior Design & Fit-Out"
      title="Interior Design & Fit-Out Company in Saudi Arabia"
      intro="Terren provides refined interior design and fit-out services for residential and commercial spaces across Saudi Arabia. Our work connects concept design, visualization, technical drawings, material coordination and fit-out execution into one clear process."
      points={points}
      projectNeeds={projectNeeds}
      serviceAreas={["Saudi Arabia", "KSA", "Jubail", "Eastern Province", "Riyadh", "Dammam", "Khobar"]}
      backHref="/interiors/"
      backLabel="Back to Interiors"
    />
  );
}