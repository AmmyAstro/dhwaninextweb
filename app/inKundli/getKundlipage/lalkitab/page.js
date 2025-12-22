

export const revalidate = 60 * 60; 

import { fetchLalKitab,  fetchLalDebt,  fetchLalHouses,  fetchLalPlanet,} from "../../../api/astroapi.server";
import LalkitabClient from "./LalkitabClient";

export default async function Page({ searchParams }) {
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

 
  const [kitabData, debtData, houseData, planetData] = await Promise.all([
    fetchLalKitab(formData),
    fetchLalDebt(formData),
    fetchLalHouses(formData),
    fetchLalPlanet(formData),
  ]);

  return (
    <LalkitabClient
      kitabData={kitabData}
      debtData={debtData}
      houseData={houseData}
      planetData={planetData}
    />
  );
}
