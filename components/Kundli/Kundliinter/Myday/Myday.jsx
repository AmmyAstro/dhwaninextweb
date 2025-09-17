"use client";

import { useSelector } from "react-redux";
import useScrollZoom from "@/app/Hooks/scrollZoom";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";
import {
  useGetDailyPredMutation,
  useGetNumeroPredMutation,
} from "@/app/redux/services/astrologyAPI";

export default function Myday() {
  useScrollZoom(".head-wrap");

  const formData = useSelector((state) => state.daUserForm);

  const isFormEmpty =
    !formData?.day ||
    !formData?.month ||
    !formData?.year ||
    !formData?.hour ||
    !formData?.min ||
    !formData?.lat ||
    !formData?.lon ||
    !formData?.tzone;

  // ✅ Fetch both Daily + Numero predictions together
  const { mainData, extraData, loading, error } = !isFormEmpty
    ? useAPIFetchMHook(
        useGetDailyPredMutation, // main API
        formData,
        null,
        true,
        "",
        [useGetNumeroPredMutation] // extra APIs array
      )
    : { mainData: null, extraData: [], loading: false, error: null };

  if (isFormEmpty) {
    return (
      <p className="text-center text-gray-400">Waiting for user data...</p>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center flex-col gap-4 items-center h-32">
        <span className="loader-all"></span>
        <span className="ml-3 text-purple-600 font-medium">
          Loading Reports...
        </span>
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  if (!mainData && !extraData?.[0]) {
    return (
      <p className="text-center text-red-500">
        Failed to fetch My Day predictions.
      </p>
    );
  }

  // ✅ Merge API results (DailyPred = mainData, NumeroPred = extraData[0])
  const daily = { ...mainData };
  const numero = extraData?.[0] || {};

  return (
    <div className="basic-kundli-charts flex flex-col md:col-span-4 text-[#000]">
      <h5 className="text-sm md:text-xl text-[#000] place-self-center font-semibold">
        <span className="text-red-500">Prediction :</span> of the Day
      </h5>

      <section className="basic-details-main w-full flex flex-col gap-6">
        <div className="head-wrap flex flex-col gap-10">
          {/* Numero Prediction */}
          {numero?.prediction && (
            <div className="p-5 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg border border-orange-300">
              <h3 className="text-lg text-center font-bold text-black mb-2">
                Today's Prediction - {numero?.prediction_date}
              </h3>
              <p className="text-sm mb-2 leading-relaxed">
                {numero?.prediction}
              </p>

              <div className="flex flex-col justify-center md:flex-row gap-5 text-sm font-semibold">
                <span className="bg-purple-300 flex justify-between items-center px-5 text-base py-2 w-[30%] rounded-full text-black">
                  <span> Lucky Color:</span>{" "}
                  <span className="font-bold">{numero?.lucky_color}</span>
                </span>
                <span className="bg-purple-300 flex justify-between items-center px-5 text-base w-[30%] py-2 rounded-full text-black">
                  <span>Lucky Number:</span>{" "}
                  <span className="font-bold">{numero?.lucky_number}</span>
                </span>
              </div>

              {daily?.birth_moon_sign && (
                <div className="text-sm text-gray-700 mt-4 font-medium">
                  <div className="flex flex-col justify-center md:flex-row gap-5 text-sm font-semibold">
                    <span className="bg-purple-300 px-5 flex w-[30%] justify-between items-center text-base py-2 rounded-full text-black">
                      <span>Moon Sign:</span>{" "}
                      <span className="font-bold">
                        {daily.birth_moon_sign}
                      </span>
                    </span>
                    <span className="bg-purple-300 px-5 flex w-[30%] justify-between items-center text-base py-2 rounded-full text-black">
                      <span>Nakshatra:</span>{" "}
                      <span className="font-bold">
                        {daily.birth_moon_nakshatra}
                      </span>
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Daily Prediction Details */}
          {daily?.prediction &&
            Object.entries(daily.prediction).map(([key, value], i) => (
              <div
                key={i}
                className="shadow p-5 rounded-lg bg-purple-100 text-[#000]"
              >
                <h3 className="text-lg font-bold text-[#7042ac] capitalize mb-1">
                  {key.replace(/_/g, " ")} :
                </h3>
                <p className="text-sm leading-relaxed">{value}</p>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
