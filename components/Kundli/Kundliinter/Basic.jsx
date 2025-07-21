'use client';

import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import {
    useGetBirthDetailsMutation,
    useGetAstroDetailsMutation,
} from '@/app/redux/services/astrologyAPI';

export default function Basic() {
    const formInput = useSelector((state) => state.form);

    // Call both APIs and assign separate state variables
    const [getBirthDetails, { data: birthData, isLoading: isLoadingBirth, isError: isErrorBirth }] =
        useGetBirthDetailsMutation();

    const [getAstroDetails, { data: astroData, isLoading: isLoadingAstro, isError: isErrorAstro }] =
        useGetAstroDetailsMutation();

    useEffect(() => {
        const { day, month, year, hour, min, lat, lon, tzone } = formInput || {};
        if (day && month && year && hour && min && lat && lon && tzone) {
            // Trigger both API calls with the same params
            const params = { day, month, year, hour, min, lat, lon, tzone };
            getBirthDetails(params);
            getAstroDetails(params);
        }
    }, [formInput, getBirthDetails, getAstroDetails]);

    if (!formInput) return <p className="text-center text-gray-400">Waiting for user data...</p>;
    if (isLoadingBirth || isLoadingAstro) return <p className="text-center text-gray-500">Loading Birth & Avakhada Details...</p>;
    if (isErrorBirth || !birthData) return <p className="text-center text-red-500">Failed to fetch birth details.</p>;
    if (isErrorAstro || !astroData) return <p className="text-center text-red-500">Failed to fetch avakhada details.</p>;

    // Process birth details
    const birthEntries = Object.entries(birthData).filter(
        ([key]) => !['day', 'month', 'year', 'hour', 'minute'].includes(key)
    );
    if (birthData.day && birthData.month && birthData.year) {
        birthEntries.unshift([
            'Date of Birth',
            `${String(birthData.day).padStart(2, '0')}-${String(birthData.month).padStart(2, '0')}-${birthData.year}`,
        ]);
    }
    if (birthData.hour !== undefined && birthData.minute !== undefined) {
        birthEntries.unshift([
            'Time of Birth',
            `${String(birthData.hour).padStart(2, '0')}:${String(birthData.minute).padStart(2, '0')}`,
        ]);
    }

    // Process avakhada (astro) details
    const astroEntries = Object.entries(astroData);

    return (
        <div className="basic-kundli-charts flex flex-col gap-4 items-center px-4 pb-10">


            <div className="flex w-full items-start gap-5 justify-center">
                <div className="basic-det w-full flex flex-col gap-2 p-2 shadow-lg rounded-lg pb-3 justify-center text-[#000]">
                    <h2 className="text-lg text-center md:text-xl font-bold text-purple-700">Basic Birth Details</h2>
                    <div className="grid grid-cols-2 gap-4">
                        {birthEntries.map(([key, value]) => (
                            <div
                                key={key}
                                className="bg-purple-200 px-2 py-2 shadow-lg rounded-lg flex items-center justify-between"
                            >
                                <span className="text-xs font-semibold capitalize">{key}:</span>
                                <span className="text-xs ml-1">{value}</span>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="basic-det w-full flex flex-col gap-2 p-2 shadow-lg rounded-lg pb-3 justify-center text-[#000]">
                    <h2 className="text-lg md:text-xl text-center font-bold text-purple-700">Avakhada Details</h2>
                    <div className="grid grid-cols-2 gap-4">
                        {astroEntries.map(([key, value]) => (
                            <div
                                key={key}
                                className="bg-purple-200 px-2 py-2 shadow-lg rounded-lg flex items-center justify-between"
                            >
                                <span className="text-xs font-semibold capitalize">{key}:</span>
                                <span className="text-xs ml-1">{value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
}
