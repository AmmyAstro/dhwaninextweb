"use client";
import { useGetPitraDoshaMutation } from "@/app/redux/services/astrologyAPI";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";
import { useSelector } from "react-redux";



export default function Pitradosh() {
    const formInput = useSelector((state) => state.form);

    // Debug: print formInput and payload
    console.log('Redux formInput:', formInput);

    const { mainData: pit, loading } = useAPIFetchMHook(useGetPitraDoshaMutation);
    if (!formInput) return <p className="text-center text-gray-400">Waiting for user data...</p>;


    if (loading || !pit) {
        return (
            <div className="flex justify-center flex-col gap-4 items-center h-32">
                <span className="loader-all"></span>
                <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
            </div>
        );
    }

    return (

        <div className="basic-kundli-charts col-span-4 flex flex-col gap-2 items-center">
            <div className="container">
                <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-5 text-center font-semibold">
                    • <strong>Pitra Dosha In Kundli</strong> •
                </h1>

                <div className="love-product-new flex flex-wrap justify-center gap-4">
                    <div className=" position-relative flex flex-col mt-4 gap-4">
                        <div className="horoscope_single_box rounded-lg border-2 border-violet-300 p-3">
                            <div className="flex flex-col items-start gap-1">
                                {/* {mainData.map((pit, index) => ( */}
                                <div className="flex flex-col items-start gap-1">
                                    <div className="text-[#000] md:text-sm text-sm mt-2 flex flex-col items-start gap-1">
                                        <span className=" font-semibold">
                                            What is Pitra Dosh :
                                        </span>
                                        <span>{pit.what_is_pitri_dosha}</span>
                                    </div>
                                    <div className="text-[#000] md:text-sm text-sm mt-2 flex flex-col items-start gap-1">
                                        <span className=" font-semibold">

                                            Pitra Dosha Causes :
                                        </span>
                                        <span>{pit.rules_matched}</span>
                                    </div>
                                    <div className="text-[#000] md:text-sm text-sm mt-2 flex flex-col items-start gap-1">
                                        <span className=" font-semibold"> Conclusion :</span>
                                        <span>{pit.conclusion}</span>
                                    </div>
                                </div>
                                {/* ))} */}
                            </div>
                        </div>


                    </div>
                </div>
            </div>
        </div>

    );
}
