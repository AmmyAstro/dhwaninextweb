"use client";

import { useGetManglikDoshaMutation } from "@/app/redux/services/astrologyAPI";
import { useAPIFetchMHook} from "@/Hooks/useAPIFetchMHook";

export default function Manglik() {
  const { mainData: manglik, loading } = useAPIFetchMHook(useGetManglikDoshaMutation);

  if (loading || !manglik) {
    return (
      <div className="flex flex-col items-center justify-center h-40 gap-2">
        <span className="loader-all"></span>
        <span className="text-purple-600 font-medium">
          Loading Manglik Dosha Report...
        </span>
      </div>
    );
  }
 
  return (
    <div className="basic-kundli-charts col-span-4 flex flex-col gap-4 items-center">
      <div className="container w-full max-w-3xl">
        <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1 sm:py-5 text-center font-semibold">
          • <strong>Manglik Dosha In Kundli</strong> •
        </h1>

        {/* Main Report */}
        <div className="rounded-lg border-2 border-violet-300 p-4 bg-white shadow-sm flex flex-col gap-2">
          <div className="text-sm text-black">
            <strong>Effectiveness of Manglik Dosha: </strong>
            {manglik.manglik_status}
          </div>
          <div className="text-sm text-black">
            <strong>Percentage of Manglik Dosha: </strong>
            {manglik.percentage_manglik_present}%
          </div>
          <div className="text-sm text-black">
            <strong>Percentage After Cancellation: </strong>
            {manglik.percentage_manglik_after_cancellation}%
          </div>
          <div className="text-sm text-black flex flex-col gap-1">
            <strong>Manglik Report: </strong>
            <span>{manglik.manglik_report}</span>
          </div>
        </div>

        {/* Extra Details */}
        <div className="flex flex-col gap-4 mt-4 text-sm text-black">
          {/* Manglik Cancel Rule */}
          {manglik.manglik_cancel_rule?.length > 0 && (
            <div className="bg-gray-100 rounded-lg p-4">
              <strong>Manglik Cancel Rule:</strong>
              <ul className="list-disc list-inside ml-4 mt-1">
                {manglik.manglik_cancel_rule.map((rule, i) => (
                  <li key={i}>{rule}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Based On Aspects & Houses */}
          {manglik.manglik_present_rule && (
            <div className="bg-gray-100 rounded-lg p-4 flex flex-col gap-3">
              {manglik.manglik_present_rule.based_on_aspect?.length > 0 && (
                <div>
                  <strong>Based On Aspects:</strong>
                  <ul className="list-disc list-inside ml-4 mt-1">
                    {manglik.manglik_present_rule.based_on_aspect.map(
                      (aspect, i) => (
                        <li key={i}>{aspect}</li>
                      )
                    )}
                  </ul>
                </div>
              )}
              {manglik.manglik_present_rule.based_on_house?.length > 0 && (
                <div>
                  <strong>Based On Houses:</strong>
                  <ul className="list-disc list-inside ml-4 mt-1">
                    {manglik.manglik_present_rule.based_on_house.map(
                      (house, i) => (
                        <li key={i}>{house}</li>
                      )
                    )}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
