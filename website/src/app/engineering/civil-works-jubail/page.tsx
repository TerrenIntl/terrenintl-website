import type { Metadata } from "next";
import SeoServicePage from "@/components/SeoServicePage";

export const metadata: Metadata = {
  title: "Civil Works Contractor in Jubail and Saudi Arabia",
  description:
    "Terren supports industrial and construction projects with civil works, concrete works, foundations, earthworks, infrastructure, drainage, paving and site preparation in Saudi Arabia.",
};

const points = [
  {
    title: "Concrete Works",
    text: "Concrete works for site requirements, industrial facilities and construction support.",
  },
  {
    title: "Foundations",
    text: "Foundation works for equipment, supports, site structures and industrial project needs.",
  },
  {
    title: "Equipment Bases",
    text: "Equipment base preparation and civil support for plant and construction environments.",
  },
  {
    title: "Earthworks",
    text: "Excavation, backfilling, grading and site preparation for project execution.",
  },
  {
    title: "Infrastructure Support",
    text: "Roads, paving, drainage, manholes, cable trenches and general infrastructure support.",
  },
  {
    title: "Industrial Civil Works",
    text: "Civil support for oil and gas, petrochemical, power, infrastructure and industrial plant projects.",
  },
];

const projectNeeds = [
  "Civil works Jubail",
  "Industrial civil works",
  "Earthworks",
  "Infrastructure works",
  "Concrete works",
  "Cable trench works",
];

export default function Page() {
  return (
    <SeoServicePage
      theme="engineering"
      label="Civil Works"
      title="Civil Works Contractor in Jubail and Saudi Arabia"
      intro="Terren supports industrial and construction clients with civil works across Saudi Arabia. Our civil scope can include concrete works, foundations, equipment bases, earthworks, infrastructure, drainage, paving and site preparation."
      points={points}
      projectNeeds={projectNeeds}
      serviceAreas={["Jubail", "Saudi Arabia", "KSA", "Eastern Province", "Oil & Gas Projects", "Industrial Projects"]}
      backHref="/engineering/"
      backLabel="Back to Engineering"
    />
  );
}