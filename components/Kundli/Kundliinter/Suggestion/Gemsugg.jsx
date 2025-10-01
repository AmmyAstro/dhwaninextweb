"use client";

import { useSelector } from "react-redux";
import { useGetGemSuggMutation } from "@/app/redux/services/astrologyAPI";
import CustomButton from "@/components/Custom/CustomButton"; // Assuming this is used elsewhere or will be re-enabled
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";
// No need for useMemo here as we are not using extraTriggersMap

export default function Gemsugg() {
  const formData = useSelector((state) => state.daUserForm); // Hook 1

  console.log("🟣 Redux formData in Gemsugg:", formData);

  const [getGemSugg] = useGetGemSuggMutation(); // Hook 2

  // Call useAPIFetchMHook unconditionally
  const { mainData: gemData, loading, error } = useAPIFetchMHook(getGemSugg, formData);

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

  if (loading) {
    return (
      <div className="flex justify-center flex-col gap-4 items-center h-32">
        <span className="loader-all"></span>
        <span className="ml-3 text-purple-600 font-medium">Loading Gemstone Suggestions...</span>
      </div>
    );
  }

  if (error) { // Check for error first
    return <p className="text-center text-red-500">{error}</p>;
  }

  // Check if gemData is actually received and not null
  if (!gemData) return <p className="text-center text-red-500">No gemstone data available.</p>;


  return (
    <div className="text-[#000] w-full flex flex-col gap-5 border border-purple-100 rounded-2xl px-4 py-3 shadow-md">
      <span className="text-center font-semibold text-2xl text-purple-700">
        Gemstone Suggestions
      </span>
      <p className="text-center text-sm">Gemstones hold unique energies that can influence your life, health, and destiny. Based on your astrological chart, the following gemstones are suggested to enhance positivity, balance your energies, and attract success, prosperity, and well-being. Each gem comes with guidance on the right metal, finger, and day to wear for maximum benefit.</p>

      <section className="basic-details-main w-full flex flex-col gap-5">
        {/* Ensure gemData is an object before calling Object.entries */}
        {gemData && Object.entries(gemData).map(([type, details], index) => (
          <div
            key={index}
            className="border border-purple-200 bg-purple-100 rounded-2xl shadow-md p-4 text-gray-800"
          >
            <h3 className="text-xl font-semibold text-purple-600 mb-2">
              {type} Gem: {details.name}
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-1 gap-5 text-sm">
              <li><strong>Semi-precious{" "} : {" "} </strong> {details.semi_gem}</li>
              <li><strong>Finger{" "} :{" "} </strong> {details.wear_finger}</li>
              <li><strong>Weight (carats){" "} :{" "} </strong> {details.weight_caret}</li>
              <li><strong>Metal{" "} :{" "} </strong> {details.wear_metal}</li>
              <li><strong>Day to Wear{" "} :{" "} </strong> {details.wear_day}</li>
              <li><strong>Deity{" "} :{" "} </strong> {details.gem_deity}</li>
            </ul>
            <div className="mt-4">
              {/* <CustomButton
                variant="purple"
                className="bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm px-4 py-2 transition">
                Buy Now
              </CustomButton> */}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}