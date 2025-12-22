export const revalidate = 60 * 60; // ✅ 1 hour cache

import { fetchGenAscRep, fetchGenNakRep } from "@/app/api/astroapi.server";
import AscendantClient from "./AscendantClient";


export default async function AscendantPage({ searchParams }) {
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

  const isInvalid =
    !formData.day ||
    !formData.month ||
    !formData.year ||
    formData.hour == null ||
    formData.min == null ||
    !formData.lat ||
    !formData.lon ||
    !formData.tzone;

  if (isInvalid) {
    return (
      <p className="text-center text-gray-400">
        Waiting for user data...
      </p>
    );
  }

  // ✅ SERVER FETCH (CACHED)
  const [ascData, nakData] = await Promise.all([
    fetchGenAscRep(formData),
    fetchGenNakRep(formData),
  ]);

  if (!ascData || !nakData) {
    return (
      <p className="text-center text-red-500">
        Failed to load Ascendant Report.
      </p>
    );
  }

  return (
    <AscendantClient
      ascData={ascData}
      nakData={nakData}
    />
  );
}
