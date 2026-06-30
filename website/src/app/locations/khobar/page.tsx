import type { Metadata } from "next";
import LocationSeoPage from "@/components/LocationSeoPage";

export const metadata: Metadata = {
  title: "Terren Company in Khobar | Interior Design, Fit-Out & Engineering",
  description:
    "Terren supports Khobar clients with interior design, fit-out works, engineering survey, civil works, electrical works, material supply and project support.",
};

export default function Page() {
  return (
    <LocationSeoPage
      locationName="Khobar"
      label="Terren in Khobar"
      title="Interior Design, Fit-Out, Engineering and Material Supply Company in Khobar"
      intro="Terren supports clients in Khobar with refined interior design and fit-out works, engineering and survey services, civil works, electrical works, material supply and project support. The Khobar page helps clients looking for residential, commercial and technical project services in Khobar and nearby Eastern Province locations."
      popularSearches={[
        "interior design company in Khobar",
        "fit-out company in Khobar",
        "residential interior design Khobar",
        "commercial fit-out Khobar",
        "topographic survey Khobar",
        "civil works contractor Khobar",
        "electrical works Khobar",
        "material supply Khobar",
      ]}
      serviceAreas={[
        "Khobar",
        "Al Khobar",
        "Eastern Province",
        "Saudi Arabia",
        "Dammam",
        "Jubail",
        "Residential Interiors",
        "Commercial Projects",
      ]}
    />
  );
}