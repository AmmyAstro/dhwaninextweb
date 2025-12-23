"use client";

import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

import {
  fetchCharDasha,
  fetchCurrentCharDasha,
  fetchYoginiDasha,
  fetchCurrentYoginiDasha,
} from "@/app/api/astroapi.server";

import CharYogClient from "./CharYogClient";

export default function CharYogClientWrapper({ hash }) {
  const formData = useSelector((state) => state.daUserForm);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!hash || !formData?.day) return;

    Promise.all([
      fetchCharDasha(formData),
      fetchCurrentCharDasha(formData),
      fetchYoginiDasha(formData),
      fetchCurrentYoginiDasha(formData),
    ]).then(([char, charc, yog, yogc]) => {
      setData({
        charData: char,
        charcData: charc,
        yogniData: yog,
        yognicData: yogc,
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
    return <p className="text-center text-gray-400">Loading Dasha data...</p>;
  }

  return (
    <section className="w-full">
      <CharYogClient
        charData={data.charData}
        charcData={data.charcData}
        yogniData={data.yogniData}
        yognicData={data.yognicData}
      />
    </section>
  );
}
