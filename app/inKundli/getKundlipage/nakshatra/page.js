// app/inKundli/getKundlipage/nakshatra/page.js
export const revalidate = 60 * 60;

import { fetchNakPrev, fetchNakToday, fetchNakTomorrow } from "@/app/api/astroapi.server";
import NakshatraTabsClient from "./NakshatraTabsClient";


export default async function NakshatraPage({ searchParams }) {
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

  // ✅ FETCH ONCE (CACHED)
  const [prev, today, tomorrow] = await Promise.all([
    fetchNakPrev(formData),
    fetchNakToday(formData),
    fetchNakTomorrow(formData),
  ]);

  return (
    <section className="w-full">
      <NakshatraTabsClient
        prev={prev}
        today={today}
        tomorrow={tomorrow}
      />
    </section>
  );
}
