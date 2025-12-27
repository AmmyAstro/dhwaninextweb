"use client";

import React from "react";
import { useSelector } from "react-redux";
import {
  useGetKPplanetsMutation,
  useGetKPhouseMutation,
  useGetKPplanetSigMutation,
} from "@/app/redux/services/astrologyAPI";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";

function roundUp(num, decimalPlaces) {
  const factor = Math.pow(10, decimalPlaces);
  return Math.ceil(num * factor) / factor;
}

export default function Kpcard() {
  const formData = useSelector((state) => state.daUserForm);

  const [getKpPlanets] = useGetKPplanetsMutation();
  const [getKpHouse] = useGetKPhouseMutation();
  const [getKpPlanetSign] = useGetKPplanetSigMutation();

  // ✅ Extra triggers as an object (like Lal Kitab)
  const extraTriggersMap = {
    house: getKpHouse,
    planetSig: getKpPlanetSign,
  };

  const { mainData: kp, extraData, loading, error } = useAPIFetchMHook(
    getKpPlanets,
    formData,
    null,
    false,
    "",
    extraTriggersMap
  );

  // ✅ Access extraData via keys
  const houseData = extraData?.house || [];
  const planetSigData = extraData?.planetSig || [];

  if (error) {
    // console.error("KP API Error:", error);
    return (
      <div className="flex flex-col items-center justify-center h-40 gap-2">
        <span className="text-red-500 font-medium">
          Failed to load KP Card: {error.message || "Unknown error"}
        </span>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-40 gap-2">
        <span className="loader-all"></span>
        <span className="text-purple-600 font-medium">Loading KP Card...</span>
      </div>
    );
  }

  if (!kp || !houseData.length || !planetSigData.length) {
    return (
      <div className="flex flex-col items-center justify-center h-40 gap-2">
        <span className="text-red-500 font-medium">KP Card data not available.</span>
      </div>
    );
  }

  return (
    <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-4 p-2">
      <div className="result-compat text-[#000] flex flex-col gap-4 mt-2 w-full max-w-6xl">
        <h5 className="text-sm md:text-2xl text-[#000] place-self-center font-semibold">
          <span className="text-red-500">"Krishnamurti </span> Paddhati (KPvvvvvvvvvvvvvvvvvvv)"
        </h5>

        {/* KP Planets */}
        <Section title="KP Planets">
          <div className="overflow-x-auto w-full">
            <div className="min-w-[60rem] flex flex-col gap-2">
              <div className="grid grid-cols-11 bg-purple-500 text-white font-semibold px-4 py-2 rounded-t-lg">
                {[
                  "Planet ID",
                  "Name",
                  "Degree",
                  "Retro(R)",
                  "House",
                  "Sign",
                  "Sign Lord",
                  "Nakshatra",
                  "Nakshatra Lord",
                  "Charan",
                  "Sub Lord",
                ].map((head, i) => (
                  <span key={i} className="text-xs md:text-sm">
                    {head}
                  </span>
                ))}
              </div>

              {kp.map((kpa, index) => (
                <div
                  key={index}
                  className="grid grid-cols-11 text-sm gap-2 px-4 py-2 bg-purple-100 rounded-lg"
                >
                  <span>{kpa.planet_id}</span>
                  <span>{kpa.planet_name}</span>
                  <span>{roundUp(kpa.degree, 2)}</span>
                  <span>{kpa.is_retro ? "Yes" : "No"}</span>
                  <span>{kpa.house}</span>
                  <span>{kpa.sign}</span>
                  <span>{kpa.sign_lord}</span>
                  <span>{kpa.nakshatra}</span>
                  <span>{kpa.nakshatra_lord}</span>
                  <span>{kpa.charan}</span>
                  <span>{kpa.sub_lord}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* KP Houses */}
        <Section title="KP Houses Significators">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {houseData.map((house) => (
              <div
                key={house.house_id}
                className="border border-purple-300 p-4 rounded-lg shadow bg-purple-50"
              >
                <h3 className="text-lg font-bold text-purple-700 mb-2">
                  House {house.house_id}
                </h3>
                <p className="text-gray-700 text-sm">
                  Significators:{" "}
                  <span className="font-medium">{house.significators.join(", ")}</span>
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* KP Planet Significators */}
        <Section title="KP Planet Significators">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {planetSigData.map((planet) => (
              <div
                key={planet.planet_id}
                className="border border-purple-300 p-4 rounded-lg shadow bg-purple-50"
              >
                <h3 className="text-lg font-bold text-purple-700 mb-2">{planet.planet_name}</h3>
                <p className="text-gray-700 text-sm mb-1">
                  <strong>Planet ID:</strong> {planet.planet_id}
                </p>
                <p className="text-gray-700 text-sm">
                  <strong>Significators:</strong> {planet.significators.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </section>
  );
}

function Section({ title, children }) {
  return (
    <section className="w-full mt-2">
      <h2 className="text-xl font-bold text-purple-800 mb-4 text-center">{title}</h2>
      {children}
    </section>
  );
}
