"use client";

import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Doshas from "@/components/Kundli/Kundliinter/Kundlidosha/Doshas";

import {
  fetchSadheSati,
  fetchManglik,
  fetchKalSharp,
  fetchPitraDosha,
} from "@/app/api/astroapi.server";

export default function DoshaClientWrapper({ hash }) {
  const formData = useSelector((state) => state.daUserForm);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!hash || !formData?.day) return;

    Promise.all([
      fetchManglik(formData),
      fetchKalSharp(formData),
      fetchPitraDosha(formData),
      fetchSadheSati(formData),
    ]).then(([manglik, kalSharp, pitra, sati]) => {
      setData({
        manglikData: manglik,
        kalSharpData: kalSharp,
        pitraDoshaData: pitra,
        satiData: sati,
      });
    });
  }, [hash, formData]);

  if (!hash) {
    return <p className="text-center text-gray-400">Missing Kundli data</p>;
  }

  if (!formData?.day) {
    return <p className="text-center text-gray-400">Kundli session expired</p>;
  }

  if (!data) {
    return <p className="text-center text-gray-400">Loading Dosha data...</p>;
  }

  return (
    <Doshas
      manglikData={data.manglikData}
      kalSharpData={data.kalSharpData}
      pitraDoshaData={data.pitraDoshaData}
      satiData={data.satiData}
    />
  );
}
