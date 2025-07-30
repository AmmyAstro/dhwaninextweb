'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import UserDetFD from '@/components/Smcompo/UserDetFD';
import Personal from '@/components/Smcompo/Personal';
import { useGetMatchAsktPMutation } from '@/app/redux/services/astrologyAPI';

const KundliMilanPage = () => {
    const [boyData, setBoyData] = useState({
        name: '',
        dob: '',
        birthTime: '',
        birthPlace: '',
    });

    const [girlData, setGirlData] = useState({ ...boyData });
    const [showForm, setShowForm] = useState(true);
    const [localMatchData, setLocalMatchData] = useState(null); // Local state for API result

    const [triggerMatch, { isLoading, isError, error }] = useGetMatchAsktPMutation();

    const handleBoyChange = e => setBoyData({ ...boyData, [e.target.name]: e.target.value });
    const handleGirlChange = e => setGirlData({ ...girlData, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();

        const payload = {
            m_day: new Date(boyData.dob).getDate(),
            m_month: new Date(boyData.dob).getMonth() + 1,
            m_year: new Date(boyData.dob).getFullYear(),
            m_hour: +boyData.birthTime.split(':')[0],
            m_min: +boyData.birthTime.split(':')[1],
            m_lat: 0,
            m_lon: 0,
            m_tzone: 5.5,
            m_birthplace: boyData.birthPlace,

            f_day: new Date(girlData.dob).getDate(),
            f_month: new Date(girlData.dob).getMonth() + 1,
            f_year: new Date(girlData.dob).getFullYear(),
            f_hour: +girlData.birthTime.split(':')[0],
            f_min: +girlData.birthTime.split(':')[1],
            f_lat: 0,
            f_lon: 0,
            f_tzone: 5.5,
            f_birthplace: girlData.birthPlace,
        };

        try {
            const result = await triggerMatch(payload).unwrap();
            setLocalMatchData(result);
            setShowForm(false);
        } catch (err) {
            console.error('API error:', err);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 py-6 px-4">
            <h1 className="text-2xl font-bold text-purple-700 text-center mb-6">Kundli Milan Report</h1>

            {showForm ? (
                <div className="flex flex-col gap-10">
                    <form onSubmit={handleSubmit} className="w-full space-y-6 pt-4 flex flex-col justify-center">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <UserDetFD title="Boy's Details" formData={boyData} handleChange={handleBoyChange} />
                            <UserDetFD title="Girl's Details" formData={girlData} handleChange={handleGirlChange} />
                        </div>
                        <button
                            type="submit"
                            className="w-[40%] place-self-center mx-auto bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-full shadow-lg"
                        >
                            Show Match Details
                        </button>
                    </form>
                </div>
            ) : (
                <div className="w-full max-w-4xl mx-auto mt-6 flex flex-col gap-10">
                    <div className="det-div w-full bg-white p-6 rounded-lg shadow-xl">
                        <div className="flex justify-center gap-6 mb-6">
                            <Image src="/ds-img/newmatchboy.png" alt="boy" width={50} height={50} />
                            <Image src="/ds-img/Couple.png" alt="couple" width={40} height={40} />
                            <Image src="/ds-img/newmatchgrl.png" alt="girl" width={50} height={50} />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                            <div className="bg-purple-200 p-4 rounded-lg">
                                <p><strong>Name:</strong> {boyData.name}</p>
                                <p><strong>DOB:</strong> {boyData.dob}</p>
                                <p><strong>Time:</strong> {boyData.birthTime}</p>
                                <p><strong>Place:</strong> {boyData.birthPlace}</p>
                            </div>
                            <div className="bg-pink-200 p-4 rounded-lg">
                                <p><strong>Name:</strong> {girlData.name}</p>
                                <p><strong>DOB:</strong> {girlData.dob}</p>
                                <p><strong>Time:</strong> {girlData.birthTime}</p>
                                <p><strong>Place:</strong> {girlData.birthPlace}</p>
                            </div>
                        </div>

                        {isLoading && (
                            <p className="py-4 text-center text-purple-600 animate-pulse">Loading match details...</p>
                        )}

                        {isError && (
                            <p className="py-4 text-center text-red-600">Error: {error?.data || error.error}</p>
                        )}

                        {localMatchData && (
                            <div className="mt-6 askdoot">
                                <h3 className="text-xl font-semibold text-center text-purple-700 mb-4">
                                    Ashtakoot Match Summary
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {Object.entries(localMatchData).map(([key, val]) => {
                                        if (key === 'total' || key === 'conclusion') return null;
                                        return (
                                            <div
                                                key={key}
                                                className="p-4 bg-purple-100 rounded-lg shadow text-black text-sm flex flex-col gap-2"
                                            >
                                                <span className="font-semibold capitalize">{key}</span>
                                                <p>{val.description}</p>
                                                <div className="grid grid-cols-2">
                                                    <span>Male:</span><span>{val.male_koot_attribute}</span>
                                                    <span>Female:</span><span>{val.female_koot_attribute}</span>
                                                </div>
                                                <span>Points: {val.received_points} / {val.total_points}</span>
                                            </div>
                                        );
                                    })}
                                </div>

                                {localMatchData.total && localMatchData.conclusion && (
                                    <div className="mt-6 p-4 bg-violet-200 rounded-lg">
                                        <h4 className="font-semibold">
                                            Total Score: {localMatchData.total.received_points} / {localMatchData.total.total_points}
                                        </h4>
                                        <p className="mt-2">{localMatchData.conclusion.report}</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="result-compat border border-gray-400 rounded-lg p-5 text-black flex flex-col gap-5">
                        <div className="flex flex-col gap-2 head-wrap">
                            <h5 className="text-center">
                                <span className="text-red-400 font-semibold">Kundli Milan & Gun Milan</span> to Check Possibilities of Marriage
                            </h5>
                            <span className="text-xs md:text-sm">
                                <p>Kundli matching, also called Gun matching or Horoscope matching...</p>
                                <p>The online gun milan software can save you time...</p>
                            </span>
                        </div>
                        <Personal />
                    </div>
                </div>
            )}
        </div>
    );
};

export default KundliMilanPage;
