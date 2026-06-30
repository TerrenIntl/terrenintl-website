import type { Metadata } from "next";
import LocationSeoPage from "@/components/LocationSeoPage";

export const metadata: Metadata = {
  title: "Terren Company in Jubail | Interiors, Civil Works & Material Supply",
  description:
    "Terren supports projects in Jubail with interior design, fit-out works, topographic survey, civil works, electrical works, material supply and manpower support.",
};

export default function Page() {
  return (
    <LocationSeoPage
      locationName="Jubail"
      label="Terren in Jubail"
      title="Interior Design, Engineering, Civil Works and Material Supply Company in Jubail"
      intro="Terren supports Jubail clients with interior design and fit-out works, engineering and survey services, civil works, electrical works, material supply and manpower support. The Jubail page is focused on industrial, oil and gas, petrochemical, commercial and residential project requirements in and around Jubail."
      popularSearches={[
        "interior design company in Jubail",
        "fit-out company in Jubail",
        "topographic survey company in Jubail",
        "civil works contractor Jubail",
        "electrical works contractor Jubail",
        "material supplier Jubail",
        "oil and gas material supply Jubail",
        "industrial project support Jubail",
      ]}
      serviceAreas={[
        "Jubail",
        "Jubail Industrial City",
        "Eastern Province",
        "Saudi Arabia",
        "Oil & Gas",
        "Petrochemical Projects",
        "Industrial Plants",
        "Construction Projects",
      ]}
    />
  );
}