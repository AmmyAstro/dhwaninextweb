export const revalidate = 60 * 60; 


import MydayClient from "@/components/Kundli/Kundliinter/Myday/MydayClient";
import {
  fetchMyDay,
  fetchNumeroDay,
} from "../../../api/astroapi.server";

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

  
  if (!formData.day || !formData.month || !formData.year) {
    return <p className="text-center">Missing parameters</p>;
  }

 
  const [dailyData, numeroData] = await Promise.all([
    fetchMyDay(formData),
    fetchNumeroDay(formData),
  ]);

  return (
    <MydayClient
      daily={dailyData}
      numero={numeroData}
    />
  );
}
