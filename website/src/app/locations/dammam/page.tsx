import type { Metadata } from "next";
import LocationSeoPage from "@/components/LocationSeoPage";

export const metadata: Metadata = {
  title: "Terren Company in Dammam | Interiors, Survey & Construction Support",
  description:
    "Terren provides interior design, fit-out works, engineering survey, civil works, electrical works and material supply support for projects in Dammam.",
};

export default function Page() {
  return (
    <LocationSeoPage
      locationName="Dammam"
      label="Terren in Dammam"
      title="Interior Design, Survey, Construction and Material Supply Company in Dammam"
      intro="Terren supports clients in Dammam with interior design and fit-out works, engineering and survey services, topographic survey support, civil works, electrical works, material supply and project execution support. The page is designed for clients searching for reliable technical and design services in Dammam and the Eastern Province."
      popularSearches={[
        "interior design company in Dammam",
        "fit-out company in Dammam",
        "topographic survey Dammam",
        "civil works contractor Dammam",
        "electrical works Dammam",
        "material supply Dammam",
        "construction support company Dammam",
        "engineering services Dammam",
      ]}
      serviceAreas={[
        "Dammam",
        "Eastern Province",
        "Saudi Arabia",
        "Khobar",
        "Jubail",
        "Industrial Projects",
        "Commercial Interiors",
        "Infrastructure Projects",
      ]}
    />
  );
}