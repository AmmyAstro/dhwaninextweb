"use client";

import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

import {
  fetchNakPrev,
  fetchNakToday,
  fetchNakTomorrow,
} from "@/app/api/astroapi.server";

import NakshatraTabsClient from "./NakshatraTabsClient";

export default function NakshatraClientWrapper({ hash }) {
  const formData = useSelector((state) => state.daUserForm);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!hash || !formData?.day) return;

    Promise.all([
      fetchNakPrev(formData),
      fetchNakToday(formData),
      fetchNakTomorrow(formData),
    ]).then(([prev, today, tomorrow]) => {
      setData({
        prev,
        today,
        tomorrow,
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
    return <p className="text-center text-gray-400">Loading Nakshatra data...</p>;
  }

  return (
    <section className="w-full">
      <NakshatraTabsClient
        prev={data.prev}
        today={data.today}
        tomorrow={data.tomorrow}
      />
    </section>
  );
}
