"use client";

import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import {  fetchGenAscRep,   fetchGenNakRep,
} from "@/app/api/astroapi.server";
import AscendantClient from "./AscendantClient";

export default function AscendantClientWrapper({ hash }) {
  const formData = useSelector((state) => state.daUserForm);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!hash || !formData?.day) return;

    Promise.all([
      fetchGenAscRep(formData),
      fetchGenNakRep(formData),
    ]).then(([asc, nak]) => {
      setData({ ascData: asc, nakData: nak });
    });
  }, [hash, formData]);

  if (!hash) {
    return <p className="text-center text-gray-400">Missing Kundli data</p>;
  }

  if (!formData?.day) {
    return <p className="text-center text-gray-400">Kundli session expired</p>;
  }

  if (!data) {
    return <p className="text-center text-gray-400">Loading Ascendant Report...</p>;
  }

  if (!data.ascData || !data.nakData) {
    return (
      <p className="text-center text-red-500">
        Failed to load Ascendant Report.
      </p>
    );
  }

  return (
    <AscendantClient
      ascData={data.ascData}
      nakData={data.nakData}
    />
  );
}
