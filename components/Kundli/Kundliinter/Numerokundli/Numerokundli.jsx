'use client';

import { useEffect, useState } from 'react';
import useScrollZoom from '@/app/Hooks/scrollZoom';
import {
    useGetNumeroDetMutation,
    useGetNumeroRepoMutation,
    useGetNumeroFavMutation,
    useGetNumeroPlaceMutation,
    useGetNumeroFastMutation,
    useGetNumeroLordMutation,
    useGetNumeroMantraMutation,
    useGetNumeroPredMutation,
} from '@/app/redux/services/astrologyAPI';
import { useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';

export default function Numerokundli() {
    useScrollZoom('.head-wrap');

    const [getNumeroDet] = useGetNumeroDetMutation();
    const [getNumeroRepo] = useGetNumeroRepoMutation();
    const [getNumeroFav] = useGetNumeroFavMutation();
    const [getNumeroPlace] = useGetNumeroPlaceMutation();
    const [getNumeroFast] = useGetNumeroFastMutation();
    const [getNumeroLord] = useGetNumeroLordMutation();
    const [getNumeroMantra] = useGetNumeroMantraMutation();
    const [getNumeroPred] = useGetNumeroPredMutation();

    const [data, setData] = useState({
        numero: null,
        report: null,
        fav: null,
        place: null,
        fast: null,
        lord: null,
        mantra: null,
        prediction: null,
    });

    const [loading, setLoading] = useState(true);
    const searchParams = useSearchParams();
    const reduxForm = useSelector((state) => state.form);
    // Prefer query params if present, else fallback to Redux
    const formInput = {
        name: searchParams.get('name') || reduxForm?.name,
        day: searchParams.get('day') || reduxForm?.day,
        month: searchParams.get('month') || reduxForm?.month,
        year: searchParams.get('year') || reduxForm?.year,
    };

 useEffect(() => {
    const fetchData = async () => {
        const { day, month, year, name } = formInput;
        if (!day || !month || !year || !name) return;

        setLoading(true);
        try {
            const [numero, report, fav, place, fast, lord, mantra, prediction] = await Promise.all([
                getNumeroDet({ day, month, year, name }).unwrap(),
                getNumeroRepo({ day, month, year, name }).unwrap(),
                getNumeroFav({ day, month, year, name }).unwrap(),
                getNumeroPlace({ day, month, year, name }).unwrap(),
                getNumeroFast({ day, month, year, name }).unwrap(),
                getNumeroLord({ day, month, year, name }).unwrap(),
                getNumeroMantra({ day, month, year, name }).unwrap(),
                getNumeroPred({ day, month, year, name }).unwrap(),
            ]);

            setData({ numero, report, fav, place, fast, lord, mantra, prediction });
        } catch (err) {
            console.error("Numerology API Error:", err);
        } finally {
            setLoading(false);
        }
    };

    if (formInput.day && formInput.month && formInput.year && formInput.name) {
        fetchData();
    }
}, [formInput.day, formInput.month, formInput.year, formInput.name]);


    const { numero, report, fav, place, fast, lord, mantra, prediction } = data;

    if (!formInput) return <p className="text-center text-gray-400">Waiting for user data...</p>;
    if (loading) {
        return (
            <div className="flex justify-center flex-col gap-4 items-center h-32">
                <span className="loader-all"></span>
                <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
            </div>
        );
    }
    if (!numero || !report) return <p className="text-center text-red-500">Failed to fetch numerology data.</p>;

    const gridItems = [
        { label: 'Destiny Number', value: numero.destiny_number },
        { label: 'Radical Number', value: numero.radical_number },
        { label: 'Name Number', value: numero.name_number },
        { label: 'Evil Number', value: numero.evil_num },
        { label: 'Favorite Color', value: numero.fav_color },
        { label: 'Favorite God', value: numero.fav_god },
        { label: 'Favorite Metal', value: numero.fav_metal },
        { label: 'Radical Ruler', value: numero.radical_ruler },
        { label: 'Neutral Number', value: numero.neutral_num },
        { label: 'Friendly Number', value: numero.friendly_num },
    ];

    const favItems = [
        { label: 'Favorite Day', value: numero.fav_day },
        { label: 'Favorite Mantra', value: numero.fav_mantra },
        { label: 'Favorite Stone', value: numero.fav_stone },
        { label: 'Favorite Substance', value: numero.fav_substone },
    ];

    const descriptionBlocks = [report, fav, place, fast, lord, mantra];

    return (
        <div className="basic-kundli-charts flex flex-col  md:col-span-4">
            <h5 className="text-sm text-center head-wrap md:text-xl text-[#000] font-semibold">
                <span className="text-red-500">"Numerology & Favorability: </span>Everything You Should Know"
            </h5>

            <section className="basic-details-main w-full flex items-center justify-start flex-col gap-6">
                <div className="head-wrap flex flex-col gap-10">

                    {prediction && (
                        <div className=" p-5 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg text-[#000] border border-orange-300">
                            <h3 className="text-lg text-center font-bold text-black mb-2">Today's Prediction - {prediction.prediction_date}</h3>
                            <p className="text-sm mb-2 leading-relaxed">{prediction.prediction}</p>
                            <div className="flex flex-col justify-center md:flex-row gap-2 text-sm font-semibold">
                                <span className="bg-purple-50 px-4 text-base py-1 rounded-full text-gray-700">
                                    Lucky Color: <span className="font-bold">{prediction.lucky_color}</span>
                                </span>
                                <span className="bg-purple-50 px-4 text-base py-1 rounded-full text-gray-700">
                                    Lucky Number: <span className="font-bold">{prediction.lucky_number}</span>
                                </span>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-4 text-[#000]">
                        {gridItems.map(({ label, value }, i) => (
                            <div
                                key={i}
                                className="flex flex-col items-center justify-center p-4 shadow-lg rounded-lg gap-2 bg-gradient-to-r from-[#c54e5a8a] to-[#7042ac8c]"
                            >
                                <span className="md:text-xl font-semibold">{value}</span>
                                <span className="bg-white font-semibold rounded-full px-2 md:px-4 py-1 text-xs md:text-[13px]">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        {favItems.map(({ label, value }, i) => (
                            <div
                                key={i}
                                className="flex flex-col md:flex-row items-center justify-between shadow-lg rounded-lg px-4 py-3">
                                <span className="text-[#000] font-semibold">{label}</span>
                                <span className="text-orange-500 font-semibold">{value}</span>
                            </div>
                        ))}
                    </div>


                    {descriptionBlocks.map(
                        (item, i) =>
                            item && (
                                <div key={i} className="shadow-xl p-5 rounded-lg bg-purple-100 text-[#000]">
                                    <h3 className="text-lg font-bold text-[#7042ac] mb-1">{item.title} :</h3>
                                    <p className="text-sm leading-relaxed">{item.description}</p>
                                </div>
                            )
                    )}



                </div>
            </section>
        </div>
    );
}
