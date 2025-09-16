"use client";

import { useSelector } from "react-redux";
import {
  useGetSadheSatiMutation,
  useGetSadheRemeMutation,
  useGetSadheDetailsMutation,
} from "@/app/redux/services/astrologyAPI";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";

export default function Sadesati() {
  const formData = useSelector((state) => state.daUserForm);

  const isFormEmpty =
    !formData?.day || !formData?.month || !formData?.year;

  // ✅ use custom hook with multiple APIs
  const {
    mainData: satiData,
    extraData,
    loading,
    error,
  } = !isFormEmpty
    ? useAPIFetchMHook(
        useGetSadheSatiMutation,     // main API
        formData,                   // payload
        null,                       // no dependent API
        false,                      // no dependent condition
        "",                         // filter not needed
        [useGetSadheRemeMutation, useGetSadheDetailsMutation] // extra APIs
      )
    : { mainData: null, extraData: [], loading: false, error: null };

  const [remeData, detailsData] = extraData || [];

  if (isFormEmpty) {
    return (
      <p className="text-center text-gray-400">
        Waiting for input form data...
      </p>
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

  if (error || !satiData || !remeData || !detailsData) {
    return (
      <p className="text-center text-red-500">
        Failed to load Sadhesati data.
      </p>
    );
  }

  return (
    <div className="px-4 py-6 max-w-7xl mx-auto">
      <h5 className="text-xl md:text-xl text-[#000] font-semibold flex items-center justify-center mb-4">
        <span className="text-red-500">"Sadhesati{" "} </span> Report
      </h5>

      {/* ✅ Basic Status Data */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full p-5 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg text-[#000] border border-orange-300">
        <Card label="Is Present" value={satiData.sadhesati_status ? "Yes" : "No"} />
        <Card label="Saturn Sign" value={satiData.saturn_sign || "—"} />
        <Card label="Saturn Retrograde" value={satiData.is_saturn_retrograde ? "Yes" : "No"} />
        <Card label="Moon Sign" value={satiData.moon_sign || "—"} />
      </div>

      {/* ✅ What is Sadhesati */}
      <div className="mt-6 bg-violet-100 rounded-lg p-6 shadow">
        <h4 className="text-lg font-semibold text-purple-900 mb-2">
          What is Sadhesati?
        </h4>
        <p className="text-gray-800 leading-relaxed text-sm md:text-base">
          {remeData.what_is_sadhesati}
        </p>
      </div>

      {/* ✅ Remedies */}
      <div className="mt-6 bg-purple-100 rounded-lg p-6 shadow">
        <h4 className="text-lg font-semibold text-purple-900 mb-4">
          Remedies for Sadhe Sati
        </h4>
        <ul className="list-disc pl-6 space-y-2 text-sm md:text-base text-gray-700">
          {remeData.remedies?.map((remedy, index) => (
            <li key={index}>{remedy}</li>
          ))}
        </ul>
      </div>

      {/* ✅ Timeline */}
      <div className="mt-6 overflow-x-auto bg-white rounded-lg shadow border">
        <h4 className="text-lg bg-purple-200 font-semibold text-center text-gray-800 px-6 py-4 border-b">
          Sadhesati Timeline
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
    </div>
  );
}

function Card({ label, value }) {
  return (
    <div className="flex items-center shadow font-semibold justify-around bg-purple-100 rounded-lg text-black flex-col sm:flex-row md:rounded-full px-2 md:px-5 py-2">
      <h4 className="text-base text-purple-700 font-semibold">{label}</h4>
      <p className="text-base font-light">{value}</p>
    </div>
  );
}
