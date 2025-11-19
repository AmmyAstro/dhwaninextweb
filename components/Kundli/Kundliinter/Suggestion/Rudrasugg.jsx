"use client";

import Image from "next/image";
import { useSelector } from "react-redux";
import { useGetRudraSuggMutation } from "@/app/redux/services/astrologyAPI";
import CustomButton from "@/components/Custom/CustomButton";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";

export default function Rudrasugg() {
  const formData = useSelector((state) => state.daUserForm);



  const [getRudraSugg] = useGetRudraSuggMutation();
  const { mainData: rudraData, loading, error } = useAPIFetchMHook(getRudraSugg, formData);
  console.log("klklklklkkkkkkkkkkkkkkkkkkkkkkkkkk", rudraData, formData);
  
  if (
    !formData?.day ||
    !formData?.month ||
    !formData?.year ||
    !formData?.hour ||
    !formData?.min ||
    !formData?.lat ||
    !formData?.lon ||
    !formData?.tzone
  ) {
    return <p className="text-center text-gray-400">Waiting for user data...</p>;
  }

  if (loading) {
    return (
      <div className="flex justify-center flex-col gap-4 items-center h-32">
        <span className="loader-all"></span>
        <span className="ml-3 text-purple-600 font-medium">Loading Rudraksha Suggestions...</span>
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  if (!rudraData) return null;

  return (
    <section className="basic-details-main w-full flex flex-col gap-5">
      <div className="flex flex-col gap-5 text-black border border-purple-200 rounded-lg shadow-lg md:px-5 px-2 py-3 bg-purple-100">
    
        <span className="text-center text-2xl font-semibold text-purple-700">
          Rudraksha Suggestion
        </span>

        <div className="flex flex-col gap-2 text-sm">
          <div className="flex justify-center">
            <Image
              src={`https://json.astrologyapi.com/v1${rudraData.img_url}`}
              width={120}
              height={120}
              alt="rudraksha image"
              className="rounded"
            />
          </div>

          <div className="flex gap-5 bg-purple-100 rounded-lg px-4 py-1">
            <h5 className="font-semibold">Rudraksha Name:</h5>
            <span>{rudraData.name}</span>
          </div>

          <div className="flex gap-5 bg-purple-100 rounded-lg px-4 py-1">
            <h5 className="font-semibold">Rudraksha Key:</h5>
            <span>{rudraData.rudraksha_key}</span>
          </div>

          <div className="flex flex-col bg-purple-100 rounded-lg px-4 py-1">
            <h5 className="font-semibold">Recommendation:</h5>
            <span>{rudraData.recommend}</span>
          </div>

          <div className="flex flex-col bg-purple-100 rounded-lg px-4 py-1">
            <h5 className="font-semibold">Details:</h5>
            <span>{rudraData.detail}</span>
          </div>

          <div className="mt-4">
            {/* <CustomButton aria-label={`Buy ${rudraData.name} Rudraksha`}
              variant="purple"
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition w-fit"
            >
              Buy Now
            </CustomButton> */}
          </div>
        </div>
      </div>
    </section>
  );
}
