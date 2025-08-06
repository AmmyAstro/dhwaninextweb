"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useGetPujaSuggMutation } from "@/app/redux/services/astrologyAPI";
import CustomButton from "@/components/Custom/CustomButton";


export default function Pujasugg() {
  const formInput = useSelector((state) => state.form);
  const [getPujaSugg, { data, isLoading, isError }] = useGetPujaSuggMutation();

  useEffect(() => {
    if (!formInput) return;
    const { day, month, year, hour, min, lat, lon, tzone } = formInput;

    if (day && month && year && hour && min && lat && lon && tzone) {
      getPujaSugg({ day, month, year, hour, min, lat, lon, tzone }).catch(console.error);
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
    return <p className="text-center text-red-500">Failed to load Puja Suggestions.</p>;
  }



  return (
    <div className="basic-kundli-charts flex flex-col gap-2 md:col-span-4 items-center px-4">
      <section className="text-[#000] w-full flex flex-col gap-4 border border-purple-100 rounded-lg px-4 py-3 shadow-md">
        <span className="text-center font-semibold text-xl text-purple-700">Puja Suggestions</span>

        <div className="text-sm text-gray-800 leading-relaxed">
          <p className="text-center">{data.summary}</p>
        </div>

        <div className="flex flex-col gap-4">
          {data.suggestions?.map((sug, index) => (
            <div
              key={index}
              className="flex  flex-col gap-2 text-[#000] border border-purple-200 rounded-lg shadow-lg px-5 py-4 bg-purple-100"
            >
              <div className="flex items-center gap-2">
                <h5 className="text-lg font-semibold text-purple-800">{sug.title}</h5>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium">Present in your Kundli:</span>
                <span>{sug.status ? "Yes" : "No"}</span>
              </div>

              <div className="text-sm">
                <h6 className="font-medium">Description:</h6>
                <p className="text-gray-700">{sug.summary}</p>
              </div>

              <div className="text-sm">
                <h6 className="font-medium">One Line:</h6>
                <p className="text-gray-700 italic">{sug.one_line}</p>
              </div>

              <div className="mt-2 flex justify-center">
                <CustomButton variant={"purple"}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm px-4 py-2  transition"
                  onClick={() => alert(`Booking ${sug.title}`)} 
                >
                  Book Now
                </CustomButton>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
