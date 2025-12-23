"use client";

import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchGenNakRep } from "../../../api/astroapi.server";
import GeneralUI from "./GeneralUI";

export default function GeneralClientWrapper({ hash }) {
  const formData = useSelector((state) => state.daUserForm);
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!hash || !formData?.day) return;

    fetchGenNakRep(formData)
      .then((res) => {
        if (!res || typeof res !== "object") {
          setError(true);
          return;
        }
        setData(res);
      })
      .catch(() => setError(true));
  }, [hash, formData]);

  if (!hash) {
    return <p className="text-center text-gray-400">Missing Kundli data</p>;
  }

  if (!formData?.day) {
    return <p className="text-center text-gray-400">Kundli session expired</p>;
  }
console.log("kkkkkkkkkkkkkkkkkkkkkkkkkkkk",error);

  if (error) {
    return (
      <p className="text-center text-red-500">
        Failed to fetch General Prediction data...
      </p>
    );
  }

  if (!data) {
    return (
      <div className="flex justify-center flex-col gap-4 items-center h-32">
        <span className="loader-all"></span>
        <span className="ml-3 text-purple-600 font-medium">
          Loading Reports...
        </span>
      </div>
    );
  }

  return <GeneralUI gendata={data} />;
}
