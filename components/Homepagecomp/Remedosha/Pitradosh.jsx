"use client";
import { useSelector } from "react-redux";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";
import { useGetPitraDoshaMutation } from "@/app/redux/services/astrologyAPI";

export default function Pitradosh() {
  const formData = useSelector((state) => state.daUserForm);
  const [getPitraDosha] = useGetPitraDoshaMutation();

  const { mainData: pit, loading, error } = useAPIFetchMHook(
    getPitraDosha,
    formData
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

  if (loading) return <p className="text-blue-500 text-center">Loading...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <div className="basic-kundli-charts col-span-4 flex flex-col gap-2 items-center">
      <div className="container">
        <h5 className="text-sm md:text-2xl text-[#000] text-center font-semibold">
          <span className="text-red-500">"Pitra Dosha </span> In Kundli"
        </h5>

        <div className="love-product-new flex flex-wrap justify-center gap-4">
          <div className="position-relative flex flex-col mt-4 gap-4">
            <div className="rounded-2xl bg-purple-100  p-3">
              <div className="flex flex-col items-start gap-2">
                <div className="text-[#000] md:text-sm text-sm">
                  <span className="font-semibold text-base text-purple-600">What is Pitra Dosh :</span>
                  <span className="block">{pit?.what_is_pitri_dosha || "N/A"}</span>
                </div>
                <div className="text-[#000] md:text-sm text-sm">
                  <span className="font-semibold text-purple-600">Pitra Dosha Causes :</span>
                  <span className="block">{pit?.rules_matched || "N/A"}</span>
                </div>
                <div className="text-[#000] md:text-sm text-sm">
                  <span className="font-semibold text-purple-600">Conclusion :</span>
                  <span className="block">{pit?.conclusion || "N/A"}</span>
                </div>
                <div className="text-[#000] md:text-sm text-sm">
                  <span className="font-semibold text-purple-600">Remedies :</span>
                  <span className="block">{pit?.remedies || "N/A"}</span>
                </div>
                <div className="text-[#000] md:text-sm text-sm">
                  <span className="font-semibold text-purple-600">Effects :</span>
                  <span className="block">{pit?.effects || "N/A"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
