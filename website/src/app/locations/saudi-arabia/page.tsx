import type { Metadata } from "next";
import LocationSeoPage from "@/components/LocationSeoPage";

export const metadata: Metadata = {
  title:
    "Terren Company in Saudi Arabia | Interiors, Engineering & Material Supply",
  description:
    "Terren provides interior design, fit-out works, topographic survey, civil works, electrical works, material supply and manpower support across Saudi Arabia.",
};

export default function Page() {
  return (
    <LocationSeoPage
      locationName="Saudi Arabia"
      label="Terren in Saudi Arabia"
      title="Interior Design, Engineering, Construction and Material Supply Company in Saudi Arabia"
      intro="Terren supports clients across Saudi Arabia with interior design and fit-out works, engineering and survey services, civil works, electrical works, material supply, manpower solutions and industrial project support. The company is built for clients who need clear communication, practical execution and reliable technical support."
      popularSearches={[
        "interior design company in Saudi Arabia",
        "fit-out company in Saudi Arabia",
        "topographic survey company in KSA",
        "civil works contractor Saudi Arabia",
        "electrical works industrial projects KSA",
        "material supply oil and gas Saudi Arabia",
        "construction support company KSA",
        "engineering services company Saudi Arabia",
      ]}
      serviceAreas={[
        "Saudi Arabia",
        "KSA",
        "Jubail",
        "Dammam",
        "Khobar",
        "Eastern Province",
        "Riyadh",
        "Oil & Gas Projects",
      ]}
    />
  );
}