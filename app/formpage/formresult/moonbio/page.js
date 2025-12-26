// app/formpage/formresult/moonbio/page.js

import { fetchMoonBio } from "../../../api/astroapi.server";
import { decodeKundliHash } from "@/utils/kundliHash";
import MoonBioClient from "./MoonBioClient";

export const revalidate = 60 * 60; // 1 hour cache

export default async function Page({ searchParams }) {
  const hash = searchParams.hash;

  if (!hash) {
    return <p className="text-center">Missing Kundli data</p>;
  }

  // 🔓 Decode hash → formData
  const formData = decodeKundliHash(hash);

  if (!formData) {
    return <p className="text-center">Invalid or expired link</p>;
  }

  // 🔥 SERVER API CALL
  const moonData = await fetchMoonBio(formData);

  if (!moonData) {
    return (
      <p className="text-center text-red-500">
        Failed to load Moon Biorhythm data.
      </p>
    );
  }

  // ✅ Pass data to client-only UI
  return <MoonBioClient daily={moonData} />;
}
