import type { Metadata } from "next";
import SeoServicePage from "@/components/SeoServicePage";

export const metadata: Metadata = {
  title: "VR Walkthrough for Interior Design in Saudi Arabia",
  description:
    "Terren provides VR walkthrough and 360-degree interior review services to help clients experience residential and commercial spaces before fit-out execution.",
};

const points = [
  {
    title: "360-Degree Walkthrough",
    text: "A virtual review that allows clients to explore rooms and understand the space before execution.",
  },
  {
    title: "Room-by-Room Review",
    text: "Each room can be reviewed for layout, movement, proportion, lighting and material balance.",
  },
  {
    title: "Remote Approval",
    text: "Clients can review the space remotely and give feedback before construction or fit-out begins.",
  },
  {
    title: "Design Confidence",
    text: "VR helps reduce uncertainty by showing how the final interior will feel in real scale.",
  },
  {
    title: "Lighting and Material Review",
    text: "Lighting, surfaces, finishes and furniture placement can be reviewed before site work.",
  },
  {
    title: "Faster Decisions",
    text: "VR review supports faster approvals and fewer site changes during execution.",
  },
];

const projectNeeds = [
  "Virtual interior review",
  "360-degree walkthrough",
  "Remote client approvals",
  "Interior visualization",
  "Design presentation",
  "VR review before fit-out",
];

export default function Page() {
  return (
    <SeoServicePage
      theme="interior"
      label="VR Walkthrough"
      title="VR Walkthrough for Interior Design in Saudi Arabia"
      intro="Terren provides VR walkthrough and 360-degree interior review support for residential and commercial spaces. This allows clients to experience scale, material balance, lighting and spatial flow before final fit-out execution."
      points={points}
      projectNeeds={projectNeeds}
      serviceAreas={["Saudi Arabia", "KSA", "Jubail", "Eastern Province", "Riyadh", "Dammam", "Khobar"]}
      backHref="/interiors/"
      backLabel="Back to Interiors"
    />
  );
}