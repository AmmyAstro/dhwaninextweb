"use client";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useGetCharDashaMutation, useGetCurrentDMutation } from "@/app/redux/services/astrologyAPI";

export default function Chardasha() {
    const formInput = useSelector((state) => state.form);

    const [getCharDasha, { data: majorData, isLoading: loadingMajor, isError: errorMajor }] = useGetCharDashaMutation();
    const [getCurrentD, { data: currentData, isLoading: loadingCurrent, isError: errorCurrent }] = useGetCurrentDMutation();

    useEffect(() => {
        if (!formInput) return;
        const { day, month, year, hour, min, lat, lon, tzone } = formInput;
        const payload = { day, month, year, hour, min, lat, lon, tzone };

        if (Object.values(payload).every(Boolean)) {
            getCharDasha(payload).catch(console.error);
            getCurrentD(payload).catch(console.error);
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

    if (errorMajor || errorCurrent || !majorData || !currentData) {
        return <p className="text-center text-red-500">Failed to load Char Dasha data.</p>;
    }

    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">
            {/* MAJOR CHAR DASHA */}
            <div className="kundli-items-box-side w-full flex flex-col md:grid md:grid-cols-4 gap-5 py-1">
                <div className="basic-kundli-charts flex flex-col gap-2 md:col-span-4 items-center">
                    <h5 className="text-sm md:text-xl text-[#000] font-semibold">
                        <span className="text-red-500">"Major Char Dasha </span> Report"
                    </h5>
                    <div className="text-[#000] w-full">
                        <div className="basic-box flex flex-col gap-1 w-full">
                            <div className="pl-ul grid grid-cols-5 bg-purple-400 rounded-lg px-5 py-2">
                                <h5 className="text-sm font-semibold">Sign Id</h5>
                                <h5 className="text-sm font-semibold">Sign Name</h5>
                                <h5 className="text-sm font-semibold">Duration</h5>
                                <h5 className="text-sm font-semibold">Start Date</h5>
                                <h5 className="text-sm font-semibold">End Time</h5>
                            </div>
                            {majorData.map((item, i) => (
                                <div key={i} className="basic-card grid grid-cols-5 gap-4 bg-purple-200 rounded-lg px-5 py-2">
                                    <span className="text-xs md:text-sm">{item.sign_id}</span>
                                    <span className="text-xs md:text-sm">{item.sign_name}</span>
                                    <span className="text-xs md:text-sm">{item.duration}</span>
                                    <span className="text-xs md:text-sm">{item.start_date}</span>
                                    <span className="text-xs md:text-sm">{item.end_date}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* CURRENT CHAR DASHA */}
            <div className="p-1 md:p-4 space-y-4 w-full">
                <div className="border flex flex-col rounded-xl p-1 md:p-1 shadow-md text-[#000]">
                    <h5 className="text-xl font-semibold text-center">
                        <span className="text-red-500">"Current Char Dasha </span> Report"
                    </h5>

                    {/* Major and Sub Dasha */}
                    <div className="flex flex-col md:flex-row text-sm items-center justify-between gap-4">
                        <div>
                            <h2 className="text-lg font-semibold">Major Dasha: {currentData.major_dasha.sign_name}</h2>
                            <p>Duration: {currentData.major_dasha.duration}</p>
                            <p>
                                From: {currentData.major_dasha.start_date} To: {currentData.major_dasha.end_date}
                            </p>
                        </div>
                        <div>
                            <h3 className="text-md font-semibold mt-4">Sub Dasha: {currentData.sub_dasha.sign_name}</h3>
                            <p>Duration: {currentData.sub_dasha.duration}</p>
                            <p>
                                From: {currentData.sub_dasha.start_date} To: {currentData.sub_dasha.end_date}
                            </p>
                        </div>
                        <div>
                            <h3 className="text-md font-semibold mt-4">Sub Sub Dasha: {currentData.sub_dasha.sign_name}</h3>
                            <p>Duration: {currentData.sub_sub_dasha.duration}</p>
                            <p>
                                From: {currentData.sub_sub_dasha.start_date} To: {currentData.sub_dasha.end_date}
                            </p>
                        </div>
                    </div>

                    {/* Sub-sub Dasha Table */}
                    <h4 className="text-md font-semibold mt-4 mb-2 text-center">Sub-Sub Dasha:</h4>
                    <div className="basic-box flex flex-col gap-1 w-full">
                        <div className="pl-ul grid grid-cols-4 bg-purple-400 rounded-lg px-5 py-2">
                            <h5 className="text-sm font-semibold">Sign Id</h5>
                            <h5 className="text-sm font-semibold">Sign Name</h5>
                            <h5 className="text-sm font-semibold">Start Date</h5>
                            <h5 className="text-sm font-semibold">End Time</h5>
                        </div>
                        {Array.isArray(currentData.sub_sub_dasha) ? (
                            currentData.sub_sub_dasha.map((sub, i) => (
                                <div key={i} className="basic-card grid grid-cols-4 gap-4 bg-purple-200 rounded-lg px-5 py-2">
                                    <span className="text-sm">{sub.sign_id}</span>
                                    <span className="text-sm">{sub.sign_name}</span>
                                    <span className="text-sm">{sub.start_date}</span>
                                    <span className="text-sm">{sub.end_date}</span>
                                </div>
                            ))
                        ) : (
                            <div className="text-center text-red-500">No Sub-Sub Dasha data available.</div>
                        )}

                    </div>
                </div>
            </div>
        </section>
    );
}
