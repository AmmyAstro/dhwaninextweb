"use client";

import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

import {
  fetchLalKitab,
  fetchLalDebt,
  fetchLalHouses,
  fetchLalPlanet,
} from "@/app/api/astroapi.server";

import LalkitabClient from "./LalkitabClient";

export default function LalkitabClientWrapper({ hash }) {
  const formData = useSelector((state) => state.daUserForm);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!hash || !formData?.day) return;

    Promise.all([
      fetchLalKitab(formData),
      fetchLalDebt(formData),
      fetchLalHouses(formData),
      fetchLalPlanet(formData),
    ]).then(([kitab, debt, house, planet]) => {
      setData({
        kitabData: kitab,
        debtData: debt,
        houseData: house,
        planetData: planet,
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
    return <p className="text-center text-gray-400">Loading Lal Kitab...</p>;
  }

  return (
    <LalkitabClient
      kitabData={data.kitabData}
      debtData={data.debtData}
      houseData={data.houseData}
      planetData={data.planetData}
    />
  );
}
