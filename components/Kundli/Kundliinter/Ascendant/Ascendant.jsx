"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  useGetGenAscRepMutation,
  useGetGenNakRepMutation,
} from "@/app/redux/services/astrologyAPI";

export default function AscendantReport() {
  const formInput = useSelector((state) => state.form);

  const [getGenAscRep] = useGetGenAscRepMutation();
  const [getGenNakRep] = useGetGenNakRepMutation();

  const [ascFinalData, setAscFinalData] = useState(null);
  const [nakFinalData, setNakFinalData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!formInput) return;

    const { day, month, year, hour, min, lat, lon, tzone } = formInput;

    if (day && month && year && hour && min && lat && lon && tzone) {
      setLoading(true);
      setErrorMessage("");

      // ASCENDANT API
      getGenAscRep({ day, month, year, hour,min, lat, lon, tzone })
        .unwrap()
        .then((res) => {
          setTimeout(() => {
            setAscFinalData(res);
          }, 0);
        })
        .catch((err) => {
          console.error("Ascendant API error:", err);
          setErrorMessage("Failed to load Ascendant report.");
        });

      // NAKSHATRA API
      getGenNakRep({ day, month, year, hour, min, lat, lon, tzone })
        .unwrap()
        .then((res) => {
          setTimeout(() => {
            setNakFinalData(res);
          }, 0);
        })
        .catch((err) => {
          console.error("Nakshatra API error:", err);
          setErrorMessage("Failed to load Nakshatra report.");
        });
    }
  }, [formInput]);

  useEffect(() => {
    if (ascFinalData && nakFinalData) {
      setLoading(false);
    }
  }, [ascFinalData, nakFinalData]);

  if (!formInput) {
    return <p className="text-center text-gray-500">Waiting for input data...</p>;
  }

  if (loading) {
    return (
      <div className="flex justify-center flex-col gap-4 items-center h-32">
        <span className="loader-all"></span>
        <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
      </div>
    );
  }

  if (errorMessage || !ascFinalData || !nakFinalData) {
    return (
      <p className="text-center text-red-500">
        {errorMessage || "Failed to load report data."}
      </p>
    );
  }

  return (
    <section className="w-full px-4 py-6 text-black">
      {/* Ascendant Report */}
      <div className="border border-purple-100 rounded-lg text-sm px-5 py-3 shadow-lg mb-5">
        <h5 className="text-center md:text-xl text-[#000] font-semibold">
          <span className="text-red-500 text-xl">General Ascendant: </span>Report
        </h5>
        <div className="flex flex-col gap-1 mt-3">
          <div className="flex items-center gap-2">
            <h2 className="font-semibold">Ascendant:</h2>
            <span>{ascFinalData.asc_report.ascendant}</span>
          </div>
          <p>{ascFinalData.asc_report.report}</p>
        </div>
      </div>

      {/* Nakshatra Report */}
      <div className="border border-purple-100 rounded-lg px-5 py-3 shadow-lg text-sm">
        <h5 className="text-center md:text-xl text-[#000] font-semibold mb-2">
          <span className="text-red-500 text-xl">General Nakshatra: </span>Report
        </h5>
        {["physical", "character", "education", "family", "health"].map((key) => (
          <div key={key} className="mb-4">
            <h2 className="font-semibold capitalize">{key}:</h2>
            {nakFinalData[key]?.map((item, idx) => (
              <p key={idx}>{item}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
