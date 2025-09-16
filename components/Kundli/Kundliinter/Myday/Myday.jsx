'use client';

import { useEffect, useState } from 'react';
import useScrollZoom from '@/app/Hooks/scrollZoom';
import {
    useGetDailyPredMutation, useGetNumeroPredMutation,


} from '@/app/redux/services/astrologyAPI';
import { useSelector } from 'react-redux';

export default function Myday() {
    useScrollZoom('.head-wrap');

    const [getDailyPred] = useGetDailyPredMutation();
    const [getNumeroPred] = useGetNumeroPredMutation();


    const [data, setData] = useState({
        daily: null,
        prediction: null,
    });

    const [loading, setLoading] = useState(true);
    const formInput = useSelector((state) => state.form);

    useEffect(() => {
        const fetchData = async () => {
            if (!formInput) return;
            const { day, month, year, hour, min, lat, lon, tzone } = formInput;
            if (!day || !month || !year || !hour || !min || !lat || !lon || !tzone) return;

            setLoading(true);
            try {
                const [daily, prediction] = await Promise.all([
                    getDailyPred({ day, month, year, hour, min, lat, lon, tzone }).unwrap(),
                    getNumeroPred({ day, month, year, hour, min, lat, lon, tzone }).unwrap(),

                ]);

                setData({ daily, prediction });
            } catch (err) {
                console.error('Numerology API Error:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [formInput]);

    const { daily, prediction } = data;

    if (!formInput) return <p className="text-center text-gray-400">Waiting for user data...</p>;
    if (loading) {
        return (
            <div className="flex justify-center flex-col gap-4 items-center h-32">
                <span className="loader-all"></span>
                <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
            </div>
        );
    }
    if (!daily || !data) return <p className="text-center text-red-500">Failed to fetch My Day data.</p>;

    // const gridItems = [
    //     { label: 'Destiny Number', value: numero.destiny_number },
    //     { label: 'Radical Number', value: numero.radical_number },
    //     { label: 'Name Number', value: numero.name_number },
    //     { label: 'Evil Number', value: numero.evil_num },
    //     { label: 'Favorite Color', value: numero.fav_color },
    //     { label: 'Favorite God', value: numero.fav_god },
    //     { label: 'Favorite Metal', value: numero.fav_metal },
    //     { label: 'Radical Ruler', value: numero.radical_ruler },
    //     { label: 'Neutral Number', value: numero.neutral_num },
    //     { label: 'Friendly Number', value: numero.friendly_num },
    // ];

    // const favItems = [
    //     { label: 'Favorite Day', value: numero.fav_day },
    //     { label: 'Favorite Mantra', value: numero.fav_mantra },
    //     { label: 'Favorite Stone', value: numero.fav_stone }, 
    //     { label: 'Favorite Substance', value: numero.fav_substone },
    // ]; 

    const descriptionBlocks = [daily];

    return (
        <div className="basic-kundli-charts flex flex-col gap-4 md:col-span-4">
            <h5 className="text-sm md:text-xl text-[#000] place-self-center font-semibold">
                <span className="text-red-500">"Prediction : </span>
                of the Day"
            </h5>

            <section className="basic-details-main w-full flex flex-col gap-6">
                <div className="head-wrap flex flex-col gap-5">

                    {prediction && (
                        <div className=" p-5 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg text-[#000] border border-orange-300">
                            <h3 className="text-lg text-center font-bold text-black mb-2">Today's Prediction - {prediction.prediction_date}</h3>
                            <p className="text-sm mb-2 leading-relaxed">{prediction.prediction}</p>

                            <div className="flex flex-col justify-center md:flex-row gap-5 text-sm font-semibold">
                                <span className="bg-purple-300 flex justify-between items-center  px-5 text-base py-2 w-[30%] rounded-full text-black">
                                    <span> Lucky Color:</span> <span className="font-bold">{prediction.lucky_color}</span>
                                </span>
                                <span className="bg-purple-300  flex justify-between items-center  px-5 text-base w-[30%] py-2 rounded-full text-black">
                                    <span>Lucky Number:</span> <span className="font-bold">{prediction.lucky_number}</span>
                                </span>
                            </div>

                            {daily?.birth_moon_sign && (
                                <div className="text-sm text-gray-700 mt-4 font-medium">

                                    <div className="flex flex-col justify-center md:flex-row gap-5 text-sm font-semibold">
                                        <span className="bg-purple-300 px-5 flex w-[30%] justify-between items-center text-base py-2 rounded-full text-black">
                                            <span>Moon Sign:</span> <span className="font-bold">{daily.birth_moon_sign}</span>
                                        </span>
                                        <span className="bg-purple-300 px-5 flex w-[30%] justify-between items-center text-base py-2 rounded-full text-black">
                                            <span>Nakshatra:</span> <span className="font-bold">{daily.birth_moon_nakshatra}</span>
                                        </span>
                                    </div>

                                </div>
                            )}
                        </div>
                    )}



                    {descriptionBlocks.map(
                        (item, i) =>
                            item?.prediction && (
                                Object.entries(item.prediction).map(([key, value], j) => (
                                    <div key={`${i}-${j}`} className="shadow p-5 rounded-lg bg-purple-100 text-[#000]">
                                        <h3 className="text-lg font-bold text-[#7042ac] capitalize mb-1">
                                            {key.replace(/_/g, ' ')} :
                                        </h3>
                                        <p className="text-sm leading-relaxed">{value}</p>
                                    </div>
                                ))
                            )
                    )}
                </div>
            </section>
        </div>
    );
}
