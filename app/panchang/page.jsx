import PanchangPage from "./PanchangPage";
import { fetchAdvPanchang } from "../api/astroFetch";

// ✅ Server-side rendered page for Panchang
export const metadata = {
  title: "Today’s Panchang | Hindu Calendar & Muhurta",
  description:
    "Get today’s Panchang with tithi, nakshatra, yoga, karan, and auspicious muhurats. Know sunrise, sunset, and daily Hindu calendar timings.",
};

export default async function Panchang() {
  const now = new Date();

  // ✅ Use ACTUAL input structure your component expects (no dummy)
  const params = {
    day: now.getDate(),
    month: now.getMonth() + 1,
    year: now.getFullYear(),
    lat: 28.6139, // Default Delhi – later replaced by geolocation
    lon: 77.209,
    tzone: 5.5,
    hour: now.getHours(),
    min: now.getMinutes(),
  };

  // 🧾 Server fetch (SSR)
  const data = await fetchAdvPanchang(params);

  // ✅ Pass SSR data into your original component
  return <PanchangPage data={data?.data || data} />;
}
