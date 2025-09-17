"use client";

import { useSelector } from "react-redux";
import { useGetNakPrevMutation } from "@/app/redux/services/astrologyAPI";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";
import useScrollZoom from "@/app/Hooks/scrollZoom";

export default function Nakprev() {
  useScrollZoom(".head-wrap");

  // ✅ Get formData from daUserForm slice
  const formData = useSelector((state) => state.daUserForm);

  console.log("🟣 Redux formData in Nakprev:", formData);

  // ✅ check if form data is empty
  const isFormEmpty =
    !formData?.day ||
    !formData?.month ||
    !formData?.year ||
    !formData?.hour ||
    !formData?.min ||
    !formData?.lat ||
    !formData?.lon ||
    !formData?.tzone;

  // ✅ useAPIFetchMHook if formData exists
  const { mainData: prev, loading, error } = !isFormEmpty
    ? useAPIFetchMHook(useGetNakPrevMutation, formData)
    : { mainData: null, loading: false, error: null };

  if (isFormEmpty) {
    return (
      <p className="text-center text-gray-500">
        Waiting for input form ...
      </p>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center flex-col gap-4 items-center h-32">
        <span className="loader-all"></span>
        <span className="ml-3 text-purple-600 font-medium">
          Loading Nakshatra Prediction...
        </span>
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  if (!prev || !prev.prediction) {
    return (
      <p className="text-center text-red-500">
        Failed to fetch prediction.
      </p>
    );
  }

  return (
    <div className="basic-kundli-charts flex flex-col md:col-span-4">
      <h5 className="text-sm md:text-xl text-[#000] place-self-center font-semibold">
        <span className="text-red-500">Nakshatra Prediction:</span> of
        Yesterday
      </h5>

      <section className="basic-details-main w-full flex flex-col gap-6">
        <div className="head-wrap flex flex-col gap-5">
          <div className="p-5 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg text-[#000] border border-orange-300">
            <div className="flex flex-col justify-center items-center md:flex-row gap-5 text-sm font-semibold">
              <span className="bg-purple-300 px-5 flex w-full md:w-[45%] justify-between items-center text-base py-2 rounded-full text-black">
                <span>Moon Sign:</span>
                <span className="font-bold">{prev.birth_moon_sign}</span>
              </span>
              <span className="bg-purple-300 px-5 flex w-full md:w-[45%] justify-between items-center text-base py-2 rounded-full text-black">
                <span>Nakshatra:</span>
                <span className="font-bold">{prev.birth_moon_nakshatra}</span>
              </span>
            </div>
          </div>

          {Object.entries(prev.prediction).map(([key, value], index) => (
            <div
              key={index}
              className="shadow p-5 rounded-lg bg-purple-100 text-[#000]"
            >
              <h3 className="text-lg font-bold text-[#7042ac] capitalize mb-1">
                {key.replace(/_/g, " ")}:
              </h3>
              <p className="text-sm leading-relaxed">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
