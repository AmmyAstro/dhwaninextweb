import { fetchAdvPanchang, fetchChaughadiya, fetchHoraMuhurat } from "../api/astroFetch";
import ChaughadiyaPage from "./ChaughadiyaPage";


export const metadata = {
  title: "Today’s Chaughadiya | Hindu Calendar & Muhurta",
  description:
    "Get today’s Chaughadiya with tithi, nakshatra, yoga, karan, and auspicious muhurats. Know sunrise, sunset, and daily Hindu calendar timings.",
};

export default async function Chaughadiya() {
  const now = new Date();

  const params = {
    day: now.getDate(),
    month: now.getMonth() + 1,
    year: now.getFullYear(),
    lat: 28.6139,
    lon: 77.209,
    tzone: 5.5,
    hour: now.getHours(),
    min: now.getMinutes(),
  };

  const data = await fetchAdvPanchang(params);
  const chaughadiyaData = await fetchChaughadiya(params);
  const horaData = await fetchHoraMuhurat(params);


  // console.log("SSR Panchang Data:", data);
  // console.log("SSR Chaughadiya Data:", chaughadiyaData);
  // console.log("SSR Hora Data:", horaData);

  return <ChaughadiyaPage data={data?.data || data} chaughadiyaData={chaughadiyaData?.data || chaughadiyaData} horaData={horaData?.data || horaData} />;
}
