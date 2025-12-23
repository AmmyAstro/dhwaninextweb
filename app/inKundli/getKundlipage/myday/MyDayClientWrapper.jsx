"use client";

import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

import {
  fetchMyDay,
  fetchNumeroDay,
} from "@/app/api/astroapi.server";

import MydayClient from "@/components/Kundli/Kundliinter/Myday/MydayClient";

export default function MyDayClientWrapper({ hash }) {
  const formData = useSelector((state) => state.daUserForm);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!hash || !formData?.day) return;

    Promise.all([
      fetchMyDay(formData),
      fetchNumeroDay(formData),
    ]).then(([daily, numero]) => {
      setData({
        daily,
        numero,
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
    return <p className="text-center text-gray-400">Loading daily predictions...</p>;
  }

  return (
    <MydayClient
      daily={data.daily}
      numero={data.numero}
    />
  );
}
