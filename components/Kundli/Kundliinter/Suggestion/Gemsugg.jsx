"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useGetGemSuggMutation } from "@/app/redux/services/astrologyAPI"; 
import CustomButton from "@/components/Custom/CustomButton";


export default function Gemsugg() {
  const formInput = useSelector((state) => state.form);
  const [getGemSugg, { data, isLoading, isError }] = useGetGemSuggMutation();

  useEffect(() => {
    if (!formInput) return;
    const { day, month, year, hour, min, lat, lon, tzone } = formInput;

    if (day && month && year && hour && min && lat && lon && tzone) {
      getGemSugg({ day, month, year, hour, min, lat, lon, tzone }).catch(console.error);
    }
  }, [formInput]);

  if (!formInput) {
    return <p className="text-center text-gray-500">Waiting for input data...</p>;
  }

  if (isLoading) {
        return (
            <div className="flex justify-center flex-col gap-4 items-center h-32">
                <span className="loader-all"></span>
                <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
            </div>
        );
    }

  if (isError || !data) {
    return <p className="text-center text-red-500">Failed to load Gemstone Suggestions.</p>;
  }

  return (
    <div className="text-[#000] w-full flex flex-col gap-5 border border-purple-100 rounded-lg px-4 py-3 shadow-md">
      <span className="text-center font-semibold text-xl text-purple-700">
        Gemstone Suggestions
      </span>

      <section className="basic-details-main w-full flex flex-col gap-5">
        {Object.entries(data).map(([type, details], index) => (
          <div
            key={index}
            className="border border-purple-200 bg-purple-100 rounded-xl shadow-md p-4  text-gray-800"
          >
            <h3 className="text-xl font-semibold text-purple-600 mb-2">
              {type} Gem: {details.name}
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-1 gap-5 text-sm">
              <li className="flex items-center gap-5">
                <strong>Semi-precious:</strong> {details.semi_gem}
              </li>
              <li className="flex items-center gap-5">
                <strong>Finger:</strong> {details.wear_finger}
              </li>
              <li className="flex items-center gap-5">
                <strong>Weight (carats):</strong> {details.weight_caret}
              </li>
              <li className="flex items-center gap-5">
                <strong>Metal:</strong> {details.wear_metal}
              </li>
              <li className="flex items-center gap-5">
                <strong>Day to Wear:</strong> {details.wear_day}
              </li>
              <li className="flex items-center gap-5">
                <strong>Deity:</strong> {details.gem_deity}
              </li>
            </ul>

          
            <div className="mt-4 ">
              <CustomButton variant={"purple"}    className="bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm px-4 py-2  transition">
                Buy Now
              </CustomButton>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
