"use client";

import React from "react";
import { useSelector } from "react-redux";
import {
  useGetLalKitabMutation,
  useGetLalDebtMutation,
  useGetLalHousesMutation,
  useGetLalPlanetMutation,
} from "@/app/redux/services/astrologyAPI";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook"; 
import { useMemo } from "react"; 

export default function Lalkitab() {
  const formData = useSelector(
    (state) => state.daUserForm ?? state.form ?? state.formInput ?? null
  );

  const [getLalKitab] = useGetLalKitabMutation();
  const [getLalDebt] = useGetLalDebtMutation();
  const [getLalHouses] = useGetLalHousesMutation();
  const [getLalPlanet] = useGetLalPlanetMutation();

  const extraTriggersMap = useMemo(() => ({
    debt: getLalDebt,
    houses: getLalHouses,
    planet: getLalPlanet,
  }), [getLalDebt, getLalHouses, getLalPlanet]);



  const { mainData: kitabData, extraData, loading, error } =
    useAPIFetchMHook(getLalKitab, formData, null, false, "", extraTriggersMap);


  const debtData = extraData.debt;
  const houseData = extraData.houses;
  const planetData = extraData.planet;


  const isFormEmpty = (
    !formData?.day ||
    !formData?.month ||
    !formData?.year ||
    !formData?.hour ||
    !formData?.min ||
    !formData?.lat ||
    !formData?.lon ||
    !formData?.tzone
  );

  if (isFormEmpty) {
    return <p className="text-center text-gray-400">Waiting for user data...</p>;
  }

  const Loader = (
    <div className="flex justify-center flex-col gap-4 items-center h-32">
      <span className="loader-all"></span>
      <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
    </div>
  );

  if (loading) return Loader;
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;


  if (!kitabData || !extraData.debt || !extraData.houses || !extraData.planet) return Loader;

  return (
    <div className="px-4 pb-10  flex flex-col items-center gap-3">
      <h5 className="text-sm md:text-2xl text-[#000] place-self-center font-semibold">
        <span className="text-red-500">"Lal Kitab </span> Prediction and Remedies"
      </h5>

      <Section title="Lal Kitab Predictions">
        <div className="overflow-x-auto w-[22rem] md:w-full text-[#000] text-xs md:text-sm">
          <div className="basic-box flex flex-col gap-1 w-[40rem] md:w-full">
            <div className="grid grid-cols-5 bg-purple-400 text-white font-semibold px-4 py-2 rounded-t-lg">
              <span>Sign</span>
              <span>Sign Name</span>
              <span>Planet</span>
              <span>Planet Small</span>
              <span>Planet Degree</span>
            </div>
            {kitabData?.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-5 px-4 py-2 bg-purple-100 rounded-lg"
              >
                <span>{item.sign}</span>
                <span>{item.sign_name}</span>
                <span>
                  {item.planet?.length ? item.planet.join(", ") : <i>No planets</i>}
                </span>
                <span>{item.planet_small?.length ? item.planet_small.join(", ") : "—"}</span>
                <span>{item.planet_degree?.length ? item.planet_degree.join(", ") : "—"}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Lal Kitab Debts" >
        <div className="grid md:grid-cols-1 gap-4">
          {/* Use debtData directly */}
          {debtData?.map((debt, idx) => (
            <div
              key={idx}
              className="border border-purple-300 p-4 rounded-2xl shadow-sm bg-purple-50"
            >
              <h4 className="text-purple-700 font-bold text-lg mb-2">{debt.debt_name}</h4>
              <p className="text-sm text-gray-700 mb-1">
                <strong>Indications:</strong> {debt.indications}
              </p>
              <p className="text-sm text-gray-700">
                <strong>Events:</strong> {debt.events}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Lal Kitab Houses">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Use houseData directly */}
          {houseData?.map((house, idx) => (
            <div
              key={idx}
              className="border-gray-400 bg-purple-100 p-4 rounded-xl shadow text-sm space-y-1 text-black"
            >
              <h5 className="text-purple-700 font-bold text-base mb-1">
                House {house.khana_number}
              </h5>
              <p className="text-xs"><strong>Maalik {" "}: {" "}</strong>{house.maalik}</p>
              <p className="text-xs"><strong>Pakka Ghar{" "}:{" "} </strong>{house.pakka_ghar}</p>
              <p className="text-xs"><strong>Kismat{" "}:{" "} </strong>{house.kismat}</p>
              <p className="text-xs"><strong>Soya{" "}:{" "} </strong>{house.soya ? "Yes" : "No"}</p>
              <p className="text-xs"><strong>Exalt{" "}: {" "}</strong>{Array.isArray(house.exalt) ? house.exalt.join(", ") : house.exalt}</p>
              <p className="text-xs"><strong>Debilitated{" "}:{" "} </strong>{Array.isArray(house.debilitated) ? house.debilitated.join(", ") : house.debilitated}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Lal Kitab Planets">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Use planetData directly */}
          {planetData?.map((planet, idx) => (
            <div
              key={idx}
              className="border-gray-400 bg-purple-100 p-2 rounded-md shadow-sm flex flex-col gap-1 text-black"
            >
              <h2 className="font-bold text-purple-700">{planet.planet}</h2>
              <p className="text-xs"><strong>Rashi{" "}: {" "}</strong>{planet.rashi}</p>
              <p className="text-xs"><strong>Soya{" "}:{" "} </strong>{planet.soya ? "Yes" : "No"}</p>
              <p className="text-xs"><strong>Position{" "}:{" "} </strong>{planet.position}</p>
              <p className="text-xs"><strong>Nature{" "}:{" "} </strong>{planet.nature}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="w-full max-w-6xl mt-2">
      <h2 className="text-xl font-bold text-purple-800 mb-3 text-center">
        {title}
      </h2>
      {children ? children : <p className="text-gray-500">No data available.</p>}
    </section>
  );
}