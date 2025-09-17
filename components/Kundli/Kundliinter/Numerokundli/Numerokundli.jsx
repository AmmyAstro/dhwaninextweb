'use client';

import useScrollZoom from '@/app/Hooks/scrollZoom';
import { useAPIFetchMHook } from '../../../../Hooks/useAPIFetchMHook';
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
import { useSelector } from 'react-redux';

export default function Numerokundli() {

    useScrollZoom('.head-wrap');

    const formData = useSelector((state) => state.daUserForm);

    const isFormEmpty =
        !formData?.day ||
        !formData?.month ||
        !formData?.year ||
        !formData?.hour ||
        !formData?.min ||
        !formData?.lat ||
        !formData?.lon ||
        !formData?.tzone;

    const { mainData, extraData, loading, error } = !isFormEmpty
        ? useAPIFetchMHook(
            useGetNumeroPredMutation,
            formData,
            null,
            true,
            "",
            [
                useGetNumeroDetMutation,
                useGetNumeroRepoMutation,
                useGetNumeroFavMutation,
                useGetNumeroPlaceMutation,
                useGetNumeroFastMutation,
                useGetNumeroLordMutation,
                useGetNumeroMantraMutation,
            ]
        )
        : { mainData: null, loading: false, error: null };

    if (isFormEmpty) {
        return <p className="text-center text-gray-400">Waiting for user data...</p>;
    }

    if (loading) {
        return (
            <div className="flex justify-center flex-col gap-4 items-center h-32">
                <span className="loader-all"></span>
                <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
            </div>
        );
    }

    if (error) {
        return <p className="text-center text-red-500">{error}</p>;
    }

    if (!daily) {
        return <p className="text-center text-red-500">Failed to fetch prediction.</p>;
    }


    const daily = { ...mainData, ...(extraData[0] || {}) };
    console.log("DAILY RESPONSE", daily);


    const gridItems = [
        { label: 'Destiny Number', value: daily?.destiny_number },
        { label: 'Radical Number', value: daily?.radical_number },
        { label: 'Name Number', value: daily?.name_number },
        { label: 'Evil Number', value: daily?.evil_num },
        { label: 'Favorite Color', value: daily?.fav_color },
        { label: 'Favorite God', value: daily?.fav_god },
        { label: 'Favorite Metal', value: daily?.fav_metal },
        { label: 'Radical Ruler', value: daily?.radical_ruler },
        { label: 'Neutral Number', value: daily?.neutral_num },
        { label: 'Friendly Number', value: daily?.friendly_num },
    ];

    const favItems = [
        { label: 'Favorite Day', value: daily?.fav_day },
        { label: 'Favorite Mantra', value: daily?.fav_mantra },
        { label: 'Favorite Stone', value: daily?.fav_stone },
        { label: 'Favorite Substance', value: daily?.fav_substone },
    ];

    const [favData, placeData, fastData, lordData, mantraData] = extraData || [];

    const descriptionBlocks = [favData, placeData, fastData, lordData, mantraData,];
// console.log("Repo API response:", repodata);

    return (
        <div className="basic-kundli-charts flex flex-col  md:col-span-4">
            <h5 className="text-sm text-center head-wrap md:text-xl text-[#000] font-semibold">
                <span className="text-red-500">"Numerology & Favorability: </span>Everything You Should Know"
            </h5>

            <section className="basic-details-main w-full flex items-center justify-start flex-col gap-6">
                <div className="head-wrap flex flex-col gap-10">

                    {daily && (
                        <div className="p-5 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg text-[#000] border border-orange-300">
                            <h3 className="text-lg text-center font-bold text-black mb-2">
                                Today's Prediction - {daily?.prediction_date}
                            </h3>
                            <p className="text-sm mb-2 leading-relaxed">{daily?.prediction}</p>
                            <div className="flex flex-col justify-center md:flex-row gap-2 text-sm font-semibold">
                                <span className="bg-purple-50 px-4 text-base py-1 rounded-full text-gray-700">
                                    Lucky Color: <span className="font-bold">{daily?.lucky_color}</span>
                                </span>
                                <span className="bg-purple-50 px-4 text-base py-1 rounded-full text-gray-700">
                                    Lucky Number: <span className="font-bold">{daily?.lucky_number}</span>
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
                                className="flex flex-col md:flex-row items-center justify-between shadow-lg rounded-lg px-4 py-3"
                            >
                                <span className="text-[#000] font-semibold">{label}</span>
                                <span className="text-orange-500 font-semibold">{value}</span>
                            </div>
                        ))}
                    </div>

                  <div className="flex flex-col gap-3">
                      {descriptionBlocks.map(
                        (item, i) =>
                            item && (
                                <div key={i} className="shadow-xl p-5 rounded-lg bg-purple-100 text-[#000]">
                                    <h3 className="text-lg font-bold text-[#7042ac] mb-1">{item?.title} :</h3>
                                    <p className="text-sm leading-relaxed">{item?.description}</p>
                                </div>
                            )
                    )}
                  </div>

                </div>
            </section>
        </div>
    );
}
