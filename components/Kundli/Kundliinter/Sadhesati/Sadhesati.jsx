"use client";

import { useSelector } from "react-redux";
import {
  useGetSadheSatiMutation,
  useGetSadheRemeMutation,
  useGetSadheDetailsMutation,
} from "@/app/redux/services/astrologyAPI";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";
import { useMemo } from "react"; // Import useMemo

export default function Sadesati() {
  const formData = useSelector((state) => state.daUserForm); // Hook 1

  const [getSadheSati] = useGetSadheSatiMutation();     // Hook 2
  const [getSadheReme] = useGetSadheRemeMutation();     // Hook 3
  const [getSadheDetails] = useGetSadheDetailsMutation(); // Hook 4

  // Create a stable object for extraTriggersMap
  const extraTriggersMap = useMemo(() => ({
    remedies: getSadheReme,   // Key for remedies data
    details: getSadheDetails, // Key for details data
  }), [getSadheReme, getSadheDetails]);

  // Use the object-based extraTriggersMap
  const { mainData: satiData, extraData, loading, error } =
    useAPIFetchMHook(getSadheSati, formData, null, false, "", extraTriggersMap);

  // Directly access the data from the extraData object
  const remeData = extraData.remedies;
  const detailsData = extraData.details;

  // --- Conditional Renders MUST come AFTER all hooks have been called ---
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
      <span className="ml-3 text-purple-600 font-medium">
        Loading Reports...
      </span>
    </div>
  );

  if (loading) {
    return Loader;
  }

  // Check for mainData and the specific extraData properties (remeData, detailsData)
  // extraData.remedies and extraData.details will be null if the API call failed
  if (error || !satiData || !remeData || !detailsData) {
    return (
      <p className="text-center text-red-500">
        Failed to load Sadhesati data. {error ? `Error: ${error}` : ''}
      </p>
    );
  }

  return (
    <div className="px-4 py-6 max-w-7xl mx-auto">
      <h5 className="text-xl md:text-2xl text-[#000] font-semibold  text-center mb-4">
        <span className="text-red-500">"Sadhesati {" "} </span> Report
      </h5>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full p-5 rounded-2xl bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg text-[#000] border border-orange-300">
        <Card label="Is Present" value={satiData.sadhesati_status ? "Yes" : "No"} />
        <Card label="Saturn Sign" value={satiData.saturn_sign || "—"} />
        <Card label="Saturn Retrograde" value={satiData.is_saturn_retrograde ? "Yes" : "No"} />
        <Card label="Moon Sign" value={satiData.moon_sign || "—"} />
      </div>


      {/* Ensure remeData is available before trying to access its properties */}
      {remeData && (
        <div className="mt-6 bg-violet-100 rounded-2xl p-6 shadow">
          <h4 className="text-lg font-semibold text-purple-900 mb-2">
            What is Sadhesati?
          </h4>
          <p className="text-gray-800 leading-relaxed text-sm md:text-base">
            {remeData.what_is_sadhesati}
          </p>
        </div>
      )}

      {remeData && remeData.remedies && (
        <div className="mt-6 bg-purple-100 rounded-2xl p-6 shadow">
          <h4 className="text-lg font-semibold text-purple-900 mb-4">
            Remedies for Sadhe Sati :
          </h4>
          <ul className="list-disc pl-6 space-y-2 text-sm md:text-base text-gray-700">
            {remeData.remedies?.map((remedy, index) => (
              <li key={index}>{remedy}</li>
            ))}
          </ul>
        </div>
      )}

      {detailsData && (
        <div className="mt-6 overflow-x-auto bg-white rounded-2xl shadow border">
          <h4 className="text-lg bg-purple-200 font-semibold text-center text-gray-800 px-6 py-4 ">
            Sadhe Sati Timeline
          </h4>
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr className="grid grid-cols-6">
                <th className="px-4 py-2 text-left font-semibold text-gray-700">Date</th>
                <th className="px-4 py-2 text-left font-semibold text-gray-700">Phase</th>
                <th className="px-4 py-2 text-left font-semibold text-gray-700">Moon Sign</th>
                <th className="px-4 py-2 text-left font-semibold text-gray-700">Saturn Sign</th>
                <th className="px-4 py-2 text-left font-semibold text-gray-700">Retrograde</th>
                <th className="px-4 py-2 text-left font-semibold text-gray-700">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700">
              {detailsData.map((item, index) => (
                <tr key={index} className="grid grid-cols-6">
                  <td className="px-4 py-2">{item.date}</td>
                  <td className="px-4 py-2">{item.type.replace(/_/g, " ")}</td>
                  <td className="px-4 py-2">{item.moon_sign}</td>
                  <td className="px-4 py-2">{item.saturn_sign}</td>
                  <td className="px-4 py-2">{item.is_saturn_retrograde ? "Yes" : "No"}</td>
                  <td className="px-4 py-2">{item.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Card({ label, value }) {
  return (
    <div className="flex items-center shadow font-semibold justify-around bg-purple-50 rounded-lg text-black flex-col sm:flex-row md:rounded-full px-2 md:px-5 py-2">
      <h4 className="text-base text-purple-700 font-semibold">{label}</h4>
      <p className="text-base font-light">{value}</p>
    </div>
  );
}