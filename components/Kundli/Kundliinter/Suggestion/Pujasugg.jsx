"use client";

import { useSelector } from "react-redux";
import { useGetPujaSuggMutation } from "@/app/redux/services/astrologyAPI";
import CustomButton from "@/components/Custom/CustomButton";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";

export default function Pujasugg() {
  const formData = useSelector((state) => state.daUserForm); 

  const [getPujaSugg] = useGetPujaSuggMutation(); 

  // Call the hook
  const { mainData: pujaData, loading, error } = useAPIFetchMHook(getPujaSugg, formData);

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

  if (isFormEmpty) return <p className="text-center text-gray-400">Waiting for user data...</p>;
  if (loading) return (
    <div className="flex justify-center flex-col gap-4 items-center h-32">
      <span className="loader-all"></span>
      <span className="ml-3 text-purple-600 font-medium">Loading Puja Suggestions...</span>
    </div>
  );
  if (error || !pujaData) return <p className="text-center text-red-500">Failed to load Puja Suggestions.</p>;

  // Safe access to suggestions
  const suggestions = pujaData?.suggestions || [];

  return (
    <div className="basic-kundli-charts flex flex-col gap-2 md:col-span-4 items-center px-4">
      <section className="text-black w-full flex flex-col gap-4 border border-purple-100 rounded-2xl px-4 py-3 shadow-md">
   
        <span className="text-center font-semibold text-2xl text-purple-700">Puja Suggestions</span>

        <div className="text-sm text-gray-800 leading-relaxed">
          <p className="text-center">{pujaData?.summary || "No summary available"}</p>
        </div>

        <div className="flex flex-col gap-4">
          {suggestions.length > 0 ? suggestions.map((sug, index) => (
            <div key={index} className="flex flex-col gap-2 text-[#000] border border-purple-200 rounded-2xl shadow-lg px-5 py-4 bg-purple-100">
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
                <CustomButton aria-label={`Book ${sug.title} Puja`}
                  variant="purple"
                  className="bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm px-4 py-2 transition"
                  onClick={() => {
                    let url = null;
                    if (sug.title === "Kal Sarpa Dosha Shanti Pujan") {
                      url = "https://dhwaniastro.com/product-details/kaalsarp-dosha-nivaran-pooja";
                    } else if (sug.title === "Pitri Dosha Shanti Pujan") {
                      url = "https://dhwaniastro.com/product-details/pitra-dosha-nivaran";
                    }
                    if (url) window.location.href = url;
                    else alert(`Booking ${sug.title}`);
                  }}
                >
                  Book Now
                </CustomButton>
              </div>
            </div>
          )) : <p className="text-gray-400 text-center">No puja suggestions available.</p>}
        </div>
      </section>
    </div>
  );
}
