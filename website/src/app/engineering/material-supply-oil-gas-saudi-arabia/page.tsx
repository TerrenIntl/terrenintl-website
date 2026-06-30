import type { Metadata } from "next";
import SeoServicePage from "@/components/SeoServicePage";

export const metadata: Metadata = {
  title: "Material Supply for Oil & Gas Projects in Saudi Arabia",
  description:
    "Terren supplies industrial project materials for oil and gas, petrochemical and construction projects including piping items, fittings, flanges, valves, cables, trays, safety items and consumables.",
};

const points = [
  {
    title: "Piping Materials",
    text: "Pipes, fittings, flanges, valves and related industrial piping items for project needs.",
  },
  {
    title: "Gaskets and Bolts",
    text: "Support for common consumables and mechanical materials required on industrial sites.",
  },
  {
    title: "Electrical Materials",
    text: "Cables, cable trays, junction boxes and related electrical support items.",
  },
  {
    title: "Safety Materials",
    text: "Safety-related materials and site support items for construction and industrial works.",
  },
  {
    title: "Civil Materials",
    text: "General civil materials and consumables required for construction and infrastructure works.",
  },
  {
    title: "Project Supply Support",
    text: "Material readiness support for oil and gas, petrochemical, industrial and construction projects.",
  },
];

const projectNeeds = [
  "Oil and gas material supply",
  "Industrial material supplier",
  "Piping materials",
  "Electrical materials",
  "Construction materials",
  "Site consumables",
];

export default function Page() {
  return (
    <SeoServicePage
      theme="engineering"
      label="Material Supply"
      title="Material Supply for Oil & Gas Projects in Saudi Arabia"
      intro="Terren supports industrial, oil and gas, petrochemical and construction projects with material supply services in Saudi Arabia. We help project teams source and arrange practical site materials, industrial items and consumables."
      points={points}
      projectNeeds={projectNeeds}
      serviceAreas={["Saudi Arabia", "KSA", "Jubail", "Eastern Province", "Oil & Gas", "Petrochemical Projects"]}
      backHref="/engineering/"
      backLabel="Back to Engineering"
    />
  );
}