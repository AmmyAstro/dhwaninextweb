export const dynamic = "force-dynamic";

import Doshas from "@/components/Kundli/Kundliinter/Kundlidosha/Doshas";
import {
  fetchSadheSati,
  fetchManglik,
  fetchKalSharp, fetchPitraDosha,
} from "../../../api/astroapi.server.js";


export default async function Page({ searchParams }) {
  console.log("✅ SERVER doshaaaaaaaaaaaaaa param:", searchParams);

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

  console.log("✅ SERVER doshaaaaaaaaaaaaaa formData:", formData);

  const [manglikData, kalSharpData, pitraDoshaData, satiData] = await Promise.all([
    fetchManglik(formData),
    fetchKalSharp(formData),
    fetchPitraDosha(formData),
    fetchSadheSati(formData),
  ]);

  console.log("✅ SERVER API doshaaaaaaaaaaaaaa:", {
    manglikData,
    kalSharpData,
    pitraDoshaData,
    satiData,
  });

  return (
    <Doshas
      manglikData={manglikData}
      kalSharpData={kalSharpData}
      pitraDoshaData={pitraDoshaData}
      satiData={satiData}
    />
  );
}
