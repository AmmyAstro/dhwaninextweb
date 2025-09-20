"use client";
import { useSelector } from "react-redux";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";
import { useGetPitraDoshaMutation } from "@/app/redux/services/astrologyAPI";

export default function Pitradosh() {
  const formData = useSelector((state) => state.daUserForm);

  console.log("🔥 Redux formData in Pitradosh:", formData);

  const { mainData : pit, loading } = useAPIFetchMHook(
    useGetPitraDoshaMutation,
    formData
  );

  if (!formData || Object.keys(formData).length === 0) {
    return <p className="text-red-500 text-center">Waiting for valid user data...</p>;
  }

  if (loading) return <p className="text-blue-500 text-center">Loading...</p>;

    return (
        <div className="basic-kundli-charts col-span-4 flex flex-col gap-2 items-center">
            <div className="container">
                <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1 sm:py-5 text-center font-semibold">
                    • <strong>Pitra Dosha In Kundli</strong> •
                </h1>

                <div className="love-product-new flex flex-wrap justify-center gap-4">
                    <div className="position-relative flex flex-col mt-4 gap-4">
                        <div className="horoscope_single_box rounded-lg border-2 border-violet-300 p-3">
                            <div className="flex flex-col items-start gap-2">
                                <div className="text-[#000] md:text-sm text-sm">
                                    <span className="font-semibold">What is Pitra Dosh :</span>
                                    <span className="block">{pit.what_is_pitri_dosha || "N/A"}</span>
                                </div>
                                <div className="text-[#000] md:text-sm text-sm">
                                    <span className="font-semibold">Pitra Dosha Causes :</span>
                                    <span className="block">{pit.rules_matched || "N/A"}</span>
                                </div>
                                <div className="text-[#000] md:text-sm text-sm">
                                    <span className="font-semibold">Conclusion :</span>
                                    <span className="block">{pit.conclusion || "N/A"}</span>
                                </div>
                                     <div className="text-[#000] md:text-sm text-sm">
                                    <span className="font-semibold">Remedies :</span>
                                    <span className="block">{pit.remedies || "N/A"}</span>
                                </div>
                                     <div className="text-[#000] md:text-sm text-sm">
                                    <span className="font-semibold">Effects :</span>
                                    <span className="block">{pit.effects || "N/A"}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
