// app/inKundli/getKundlipage/suggestion/page.js
export const revalidate = 60 * 60;

import { fetchGemSuggestion, fetchPujaSuggestion, fetchRudraSuggestion } from "@/app/api/astroapi.server";
import SuggestTabsClient from "./SuggestTabsClient";


export default async function SuggestPage({ searchParams }) {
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
    return <p className="text-center text-gray-400">Waiting for user data...</p>;
  }

 
  const [pujaData, gemData, rudraData] = await Promise.all([
    fetchPujaSuggestion(formData),
    fetchGemSuggestion(formData),
    fetchRudraSuggestion(formData),
  ]);

  return (
    <section className="w-full">
      <SuggestTabsClient
        pujaData={pujaData}
        gemData={gemData}
        rudraData={rudraData}
      />
    </section>
  );
}
