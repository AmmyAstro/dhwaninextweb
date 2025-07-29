"use client";

import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import {
    useGetYogDashaMutation,
    useGetCrtYogDMutation,
} from "@/app/redux/services/astrologyAPI"; // Adjust path as needed

export default function Yoginidasha() {
    const formInput = useSelector((state) => state.form);

    const [getYogDasha, { data: majorYogData, isLoading: loadingMajor, isError: errorMajor }] = useGetYogDashaMutation();
    const [getCrtYogD, { data: currentYogData, isLoading: loadingCurrent, isError: errorCurrent }] = useGetCrtYogDMutation();

    useEffect(() => {
        if (!formInput) return;

        const { day, month, year, hour, min, lat, lon, tzone } = formInput;
        const payload = { day, month, year, hour, min, lat, lon, tzone };

        if (Object.values(payload).every(Boolean)) {
            getYogDasha(payload).catch(console.error);
            getCrtYogD(payload).catch(console.error);
        }
    }, [formInput]);

    if (!formInput) {
        return <p className="text-center text-gray-500">Waiting for input data...</p>;
    }

    if (loadingMajor || loadingCurrent) {
        return (
            <div className="flex justify-center flex-col gap-4 items-center h-32">
                <span className="loader-all"></span>
                <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
            </div>
        );
    }

    if (errorMajor || errorCurrent || !majorYogData || !currentYogData) {
        return <p className="text-center text-red-500">Failed to load Yogini Dasha data.</p>;
    }

    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">
            {/* MAJOR YOGINI DASHA */}
            <div className="kundli-items-box-side w-full flex flex-col md:grid md:grid-cols-4 gap-5 py-1">
                <div className="basic-kundli-charts flex flex-col gap-2 md:col-span-4 items-center">
                    <h5 className="text-sm md:text-xl text-[#000] font-semibold">
                        <span className="text-red-500">"Major Yogini Dasha </span> Report"
                    </h5>
                    <div className="text-[#000] w-full">
                        <div className="basic-box flex flex-col gap-1 w-full">
                            <div className="pl-ul grid grid-cols-5 bg-purple-400 rounded-lg px-5 py-2">
                                <h5 className="text-sm font-semibold">Dasha Id</h5>
                                <h5 className="text-sm font-semibold">Dasha Name</h5>
                                <h5 className="text-sm font-semibold">Start Date</h5>
                                <h5 className="text-sm font-semibold">End Date</h5>
                                <h5 className="text-sm font-semibold">Duration</h5>
                            </div>
                            {Array.isArray(majorYogData) &&
                                majorYogData.map((item, i) => (
                                    <div key={i} className="basic-card grid grid-cols-5 gap-4 bg-purple-200 rounded-lg px-5 py-2">
                                        <span className="text-xs md:text-sm">{item.dasha_id}</span>
                                        <span className="text-xs md:text-sm">{item.dasha_name}</span>
                                        <span className="text-xs md:text-sm">{item.start_date}</span>
                                        <span className="text-xs md:text-sm">{item.end_date}</span>
                                        <span className="text-xs md:text-sm">{item.duration}</span>
                                    </div>
                                ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* CURRENT YOGINI DASHA */}
            <div className="p-4 space-y-4 w-full">
                <div className="border flex flex-col rounded-xl p-4 shadow-md text-[#000]">
                    <h5 className="text-sm md:text-xl text-[#000] font-semibold text-center">
                        <span className="text-red-500">"Current Yogini Dasha </span> Report"
                    </h5>

                    <div className="flex flex-col text-sm md:text-base md:flex-row items-center justify-between gap-6">
                        {/* MAJOR DASHA */}
                        <div className="flex flex-col">
                            <h2 className="text-lg font-semibold">Major Dasha:</h2>
                            <span className="flex items-center gap-1">
                                <h3>Dasha Id :</h3> <span>{currentYogData.major_dasha?.dasha_id}</span>
                            </span>
                            <span className="flex items-center gap-1">
                                <h3>Dasha Name :</h3> <span>{currentYogData.major_dasha?.dasha_name}</span>
                            </span>
                            <span className="flex items-center gap-1">
                                <h3>Start Date :</h3> <span>{currentYogData.major_dasha?.start_date}</span>
                            </span>
                            <span className="flex items-center gap-1">
                                <h3>End Date :</h3> <span>{currentYogData.major_dasha?.end_date}</span>
                            </span>
                        </div>

                        {/* SUB DASHA */}
                        <div className="flex flex-col">
                            <h2 className="text-lg font-semibold mt-4">Sub Dasha:</h2>
                            <span className="flex items-center gap-1">
                                <h3>Dasha Id :</h3> <span>{currentYogData.sub_dasha?.dasha_id}</span>
                            </span>
                            <span className="flex items-center gap-1">
                                <h3>Dasha Name :</h3> <span>{currentYogData.sub_dasha?.dasha_name}</span>
                            </span>
                            <span className="flex items-center gap-1">
                                <h3>Start Date :</h3> <span>{currentYogData.sub_dasha?.start_date}</span>
                            </span>
                            <span className="flex items-center gap-1">
                                <h3>End Date :</h3> <span>{currentYogData.sub_dasha?.end_date}</span>
                            </span>
                        </div>

                        {/* SUB SUB DASHA */}
                        <div className="flex flex-col">
                            <h2 className="text-lg font-semibold mt-4">Sub Sub Dasha:</h2>
                            <span className="flex items-center gap-1">
                                <h3>Dasha Id :</h3> <span>{currentYogData.sub_sub_dasha?.dasha_id}</span>
                            </span>
                            <span className="flex items-center gap-1">
                                <h3>Dasha Name :</h3> <span>{currentYogData.sub_sub_dasha?.dasha_name}</span>
                            </span>
                            <span className="flex items-center gap-1">
                                <h3>Start Date :</h3> <span>{currentYogData.sub_sub_dasha?.start_date}</span>
                            </span>
                            <span className="flex items-center gap-1">
                                <h3>End Date :</h3> <span>{currentYogData.sub_sub_dasha?.end_date}</span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
