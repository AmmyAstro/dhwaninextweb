"use client";

import {
  useGetKalDoshaMutation,
  useGetPujaSuggMutation,
} from "@/app/redux/services/astrologyAPI";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";

export default function Kalsharph() {
  const { mainData: kalData, dependentData: pujaarr, loading: isLoading, error: isError } =
    useAPIFetchMHook(
      useGetKalDoshaMutation,
      useGetPujaSuggMutation,
      true,           // only fetch Puja if KalDosha present
      "KAL_SARPA"     // filter Puja suggestions
    );

  if (isLoading) return <p className="text-center text-purple-600">Loading Kalsharp Dosha...</p>;
  if (isError || !kalData) return <p className="text-center text-red-500">Failed to load Kalsharp Dosha.</p>;

  const mainDataArray = [{
    present: kalData.present,
    type: kalData.type,
    name: kalData.name,
    house_id: kalData.report?.house_id,
    one_line: kalData.one_line,
    report: kalData.report?.report,
  }];

  return (
    <div className="basic-kundli-charts col-span-4 flex flex-col gap-2 items-center">
      <div className="container">
        <h1 className="text-[#2f1254] text-md sm:text-2xl py-1 sm:py-2 text-center font-semibold">
          • <strong>Kalsharp Dosha In Kundli</strong> •
        </h1>

        {/* Main Report */}
        <div className="p-4 bg-purple-50 shadow-md rounded-lg border-2 border-violet-300">
          {mainDataArray.map((kal, index) => (
            <div key={index} className="flex flex-col items-start gap-2 text-sm text-black">
              <div><b>Kalsharp Dosha Present:</b> {kal.present ? "Yes" : "No"}</div>
              <div><b>Type:</b> {kal.type}</div>
              <div><b>Name:</b> {kal.name}</div>
              <div><b>House Effected:</b> {kal.house_id}</div>
              <div><b>Report:</b> {kal.one_line}</div>
              <div><b>Main Report:</b>
                <div dangerouslySetInnerHTML={{ __html: kal.report }} />
              </div>
            </div>
          ))}
        </div>

        {/* Puja Suggestions */}
        {kalData.present && (
          <div className="puja-kal flex flex-col mt-4 gap-2">
            <h1 className="text-[#2f1254] text-md sm:text-2xl text-center font-semibold">
              • <strong>Kalsharp Remedies & Puja Suggestions</strong> •
            </h1>

            {pujaarr?.length > 0 ? (
              pujaarr.map((sug, index) => (
                <div key={index} className="p-4 bg-purple-50 shadow-md rounded-lg border-2 border-violet-300 text-sm text-black">
                  <h5 className="font-semibold text-xl">{sug.title}</h5>
                  <div className="flex flex-col gap-1">
                    <b>Description:</b>
                    {sug.summary
                      .split(/(?:^|\s)(?=\d+\.)/)
                      .map((line, i) => line.trim() && <span key={i}>{line.trim()}</span>)
                    }
                  </div>
                  <div><b>One Line:</b> {sug.one_line}</div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center">No Puja Suggestions available.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
