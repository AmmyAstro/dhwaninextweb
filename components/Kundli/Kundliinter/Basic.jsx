'use client';

import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import {
    useGetBirthDetailsMutation,
    useGetAstroDetailsMutation,
    useGetBasicPanchangMutation,
} from '@/app/redux/services/astrologyAPI';

export default function Basic() {
    const formInput = useSelector((state) => state.form);

    const [getBirthDetails, { data: birthData, isLoading: isLoadingBirth, isError: isErrorBirth }] =
        useGetBirthDetailsMutation();
    const [getAstroDetails, { data: astroData, isLoading: isLoadingAstro, isError: isErrorAstro }] =
        useGetAstroDetailsMutation();
    const [getBasicPanchang, { data: bpData, isLoading: isLoadingbp, isError: isErrorbp }] =
        useGetBasicPanchangMutation();

    useEffect(() => {
        const { day, month, year, hour, min, lat, lon, tzone } = formInput || {};
        if (day && month && year && hour !== undefined && min !== undefined && lat && lon && tzone) {
            const params = { day, month, year, hour, min, lat, lon, tzone };
            getBirthDetails(params);
            getAstroDetails(params);
            getBasicPanchang(params);
        }
    }, [formInput, getBirthDetails, getAstroDetails, getBasicPanchang]);

    if (!formInput) return <Message text="Waiting for user data..." color="gray" />;
    if (isLoadingBirth || isLoadingAstro || isLoadingbp){
        return (
            <div className="flex justify-center flex-col gap-4 items-center h-32">
                <span className="loader-all"></span>
                <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
            </div>
        );
    }
    if (isErrorBirth || !birthData) return <Message text="Failed to fetch birth details." color="red" />;
    if (isErrorAstro || !astroData) return <Message text="Failed to fetch avakhada details." color="red" />;
    if (isErrorbp || !bpData) return <Message text="Failed to fetch panchang details." color="red" />;

    const format = (val) =>
        typeof val === 'number' && val % 1 !== 0 ? val.toFixed(4) : val;

    const makeEntries = (data, exclude = []) =>
        Object.entries(data)
            .filter(([k]) => !exclude.includes(k))
            .map(([k, v]) => [k, format(v)]);

    const birthEntries = makeEntries(birthData, ['day', 'month', 'year', 'hour', 'minute', 'seconds']);
    if (birthData?.hour !== undefined && birthData?.minute !== undefined && birthData?.seconds !== undefined) {
        birthEntries.unshift([
            'Time of Birth',
            `${String(birthData.hour).padStart(2, '0')}:${String(birthData.minute).padStart(2, '0')}:${String(
                birthData.seconds
            ).padStart(2, '0')}`,
        ]);
    }
    if (birthData?.day && birthData?.month && birthData?.year) {
        birthEntries.unshift([
            'Date of Birth',
            `${String(birthData.day).padStart(2, '0')}-${String(birthData.month).padStart(2, '0')}-${birthData.year}`,
        ]);
    }
    if (formInput?.name) {
        birthEntries.unshift(['Name', formInput.name]);
    }

    const astroEntries = makeEntries(astroData);
    const bpEntries = makeEntries(bpData);

    return (
        <div className="basic-kundli-charts flex flex-col gap-4 items-center px-4 pb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
                <div className="flex flex-col gap-5">
                    <DetailCard title="Basic Birth Details" entries={birthEntries} />
                    <DetailCard title="Basic Panchang Details" entries={bpEntries} />
                </div>
                <DetailCard title="Avakhada Details" entries={astroEntries} />
            </div>
        </div>
    );
}

function Message({ text, color }) {
    return <p className={`text-center text-${color}-500`}>{text}</p>;
}

function DetailCard({ title, entries }) {
    return (
        <div className="w-full p-3 shadow-lg rounded-lg bg-white text-black">
            <h2 className="text-lg md:text-xl font-bold text-center text-purple-700 mb-2">{title}</h2>
            <div className="grid grid-cols-2 gap-4">
                {entries.map(([key, value]) => (
                    <div
                        key={key}
                        className="bg-purple-200 px-2 py-2 rounded-lg shadow flex items-center justify-between"
                    >
                        <span className="text-sm font-semibold capitalize">{key}:</span>
                        <span className="text-sm ml-1">{value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
 