"use client";

import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

import {
  fetchSadheSati,
  fetchSadheRemedies,
  fetchSadheDetails,
} from "@/app/api/astroapi.server";
import Sadhesati from "@/components/Kundli/Kundliinter/Sadhesati/Sadhesati";


export default function SadeSatiClientWrapper({ hash }) {
  const formData = useSelector((state) => state.daUserForm);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!hash || !formData?.day) return;

    Promise.all([
      fetchSadheSati(formData),
      fetchSadheRemedies(formData),
      fetchSadheDetails(formData),
    ]).then(([sati, remedies, details]) => {
      setData({
        satiData: sati,
        remeData: remedies,
        detailsData: details,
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
    return <p className="text-center text-gray-400">Loading Sade Sati data...</p>;
  }

  return (
    <Sadhesati
      satiData={data.satiData}
      remeData={data.remeData}
      detailsData={data.detailsData}
    />
  );
}
