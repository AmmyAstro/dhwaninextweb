"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useGetRudraSuggMutation } from "@/app/redux/services/astrologyAPI";
import CustomButton from "@/components/Custom/CustomButton";

export default function Rudrasugg() {
  const formInput = useSelector((state) => state.form);
  const [getRudraSugg, { data, isLoading, isError }] = useGetRudraSuggMutation();

  useEffect(() => {
    if (!formInput) return;
    const { day, month, year, hour, min, lat, lon, tzone } = formInput;

    if (day && month && year && hour && min && lat && lon && tzone) {
      getRudraSugg({ day, month, year, hour, min, lat, lon, tzone }).catch(console.error);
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
    return <p className="text-center text-red-500">Failed to load Rudraksha Suggestions.</p>;
  }

  return (
    <section className="basic-details-main w-full flex flex-col gap-5">
      <div className="flex flex-col gap-5 text-[#000] border border-purple-200 rounded-lg shadow-lg md:px-5 px-2 py-3 bg-purple-100">
        <div className="flex flex-col gap-2">
          <span className="text-center text-xl font-semibold text-purple-700">Rudraksha Suggestion</span>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex justify-center">
              <Image
                src={`https://json.astrologyapi.com/v1${data.img_url}`}
                width={120}
                height={120}
                alt="rudraksha image"
                className="rounded"
              />

            </div>
            {console.log("data.img_url", data.img_url)}

            <div className="flex gap-5 bg-purple-100 rounded-lg px-4 py-2">
              <h5 className="font-semibold">Rudraksha Name:</h5>
              <span>{data.name}</span>
            </div>

            <div className="flex gap-5 bg-purple-100 rounded-lg px-4 py-2">
              <h5 className="font-semibold">Rudraksha Key:</h5>
              <span>{data.rudraksha_key}</span>
            </div>

            <div className="flex flex-col justify-around bg-purple-100 rounded-lg px-4 py-2">
              <h5 className="font-semibold">Recommendation:</h5>
              <span>{data.recommend}</span>
            </div>

            <div className="flex flex-col justify-around bg-purple-100 rounded-lg px-4 py-2">
              <h5 className="font-semibold">Details:</h5>
              <span>{data.detail}</span>
            </div>


            <div className="mt-4">
              <CustomButton variant={"purple"} className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition w-fit">
                Buy Now
              </CustomButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
