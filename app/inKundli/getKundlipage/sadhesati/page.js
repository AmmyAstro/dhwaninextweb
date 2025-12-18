export const dynamic = "force-dynamic";

import {
  fetchSadheSati,
  fetchSadheRemedies,
  fetchSadheDetails,
} from "../../../../app/api/astroapi.server.js";

import Sadhesati from "@/components/Kundli/Kundliinter/Sadhesati/Sadhesati";

export default async function Page({ searchParams }) {
  console.log("✅ SERVER sadhesati searchParams:", searchParams);

  const formData = {
    day: Number(searchParams.day),
    month: Number(searchParams.month),
    year: Number(searchParams.year),
    hour: Number(searchParams.hour),
    min: Number(searchParams.min),
    lat: Number(searchParams.lat),
    lon: Number(searchParams.lon),
    tzone: Number(searchParams.tzone),
  };

  console.log("✅ SERVER sadhesati formData:", formData);

  const [satiData, remeData, detailsData] = await Promise.all([
    fetchSadheSati(formData),
    fetchSadheRemedies(formData),
    fetchSadheDetails(formData),
  ]);

  console.log("✅ SERVER API sadhesati RESPONSE:", {
    satiData,
    remeData,
    detailsData,
  });

  return (
    <Sadhesati
      satiData={satiData}
      remeData={remeData}
      detailsData={detailsData}
    />
  );
}
