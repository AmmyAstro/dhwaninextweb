"use client";

import { useSelector } from "react-redux";
import {
  useGetKalDoshaMutation,
  useGetPujaSuggMutation,
} from "@/app/redux/services/astrologyAPI";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";

export default function Kalsharph() {
  const formData = useSelector((state) => state.daUserForm);

  // 🔎 Check if form is filled
  const isFormEmpty =
    !formData?.day || !formData?.month || !formData?.year;


const [getKalDosha] = useGetKalDoshaMutation();
const [getPujaSugg] = useGetPujaSuggMutation();

  const { mainData: kalData,extraData: pujaData,loading,error,} = useAPIFetchMHook( getKalDosha,
        formData,
        null,
        false,
        "KAL_SARPA",
        [getPujaSugg] 
      );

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
      <p className="text-center text-purple-600">
        Loading Kalsharp Dosha...
      </p>
    );
  }

  if (error || !kalData) {
    return (
      <p className="text-center text-red-500">
        Failed to load Kalsharp Dosha.
      </p>
    );
  }

  // ✅ Filter sirf Kal Sarpa wali puja
  const kalSarpaPuja =
    pujaData?.[0]?.suggestions?.find(
      (s) => s.puja_id === "KAL_SARPA"
    ) || null;

  return (
    <div className="basic-kundli-charts col-span-4 flex flex-col gap-2 items-center">
      <div className="container">
        <h1 className="text-[#2f1254] text-md sm:text-2xl py-1 sm:py-2 text-center font-semibold">
          • <strong>Kalsharp Dosha In Kundli</strong> •
        </h1>

        {/* ✅ Main Report */}
        <div className="p-4 bg-purple-50 shadow-md rounded-lg border-2 border-violet-300">
          <div className="flex flex-col items-start gap-2 text-sm text-black">
            <div>
              <b>Kalsharp Dosha Present:</b>{" "}
              {kalData.present ? "Yes" : "No"}
            </div>
            <div>
              <b>Type:</b> {kalData.type}
            </div>
            <div>
              <b>Name:</b> {kalData.name}
            </div>
            <div>
              <b>House Effected:</b> {kalData.report?.house_id}
            </div>
            <div>
              <b>Report:</b> {kalData.one_line}
            </div>
            <div>
              <b>Main Report:</b>
              <div
                dangerouslySetInnerHTML={{
                  __html: kalData.report?.report,
                }}
              />
            </div>
          </div>
        </div>

        {/* ✅ Show Only Kal Sarpa Puja */}
        {kalData.present && kalSarpaPuja && (
          <div className="puja-kal flex flex-col mt-4 gap-2">
            <h1 className="text-[#2f1254] text-md sm:text-2xl text-center font-semibold">
              • <strong>Kalsharp Remedies & Puja Suggestion</strong> •
            </h1>

            <div className="p-4 bg-purple-50 shadow-md rounded-lg border-2 border-violet-300 text-sm text-black">
              <h5 className="font-semibold text-xl">
                {kalSarpaPuja.title}
              </h5>
              <div className="flex flex-col gap-1">
                <b>Description:</b>
                {kalSarpaPuja.summary}
              </div>
              <div>
                <b>One Line:</b> {kalSarpaPuja.one_line}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
