'use client';
import useScrollZoom from '@/app/hooks/scrollZoom';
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
import { useMemo } from 'react';

export default function Numerokundli() {
  useScrollZoom('.head-wrap');

  const formData = useSelector(state => state.daUserForm);

  const [getNumeroPred] = useGetNumeroPredMutation();
  const [getNumeroDet] = useGetNumeroDetMutation();
  const [getNumeroRepo] = useGetNumeroRepoMutation();
  const [getNumeroFav] = useGetNumeroFavMutation();
  const [getNumeroPlace] = useGetNumeroPlaceMutation();
  const [getNumeroFast] = useGetNumeroFastMutation();
  const [getNumeroLord] = useGetNumeroLordMutation();
  const [getNumeroMantra] = useGetNumeroMantraMutation();

  // Create a stable object of extra triggers using useMemo
  const extraTriggersMap = useMemo(() => ({
    det: getNumeroDet,
    repo: getNumeroRepo,
    fav: getNumeroFav,
    place: getNumeroPlace,
    fast: getNumeroFast,
    lord: getNumeroLord,
    mantra: getNumeroMantra,
  }), [
    getNumeroDet,
    getNumeroRepo,
    getNumeroFav,
    getNumeroPlace,
    getNumeroFast,
    getNumeroLord,
    getNumeroMantra,
  ]);

  const { mainData, extraData, loading, error } = useAPIFetchMHook(
    getNumeroPred,
    formData,
    null, // dependentTrigger (if not needed, pass null)
    true, // dependentCondition
    "",   // dependentFilterId
    extraTriggersMap // Pass the object here
  );

  // No need for mappedExtraData anymore, as extraData is already an object
  // const mappedExtraData = useMemo(() => { /* ... */ }, [extraData]);

  const isFormEmpty = !formData?.day || !formData?.month || !formData?.year || !formData?.hour || !formData?.min || !formData?.lat || !formData?.lon || !formData?.tzone;

  if (isFormEmpty) return <p className="text-center text-gray-400">Waiting for user data...</p>;
  if (loading) return <div className="flex justify-center flex-col gap-4 items-center h-32"><span className="loader-all"></span><span className="ml-3 text-purple-600 font-medium">Loading Reports...</span></div>;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!mainData) return <p className="text-center text-red-500">Failed to fetch prediction.</p>;

  // Now, directly use extraData as an object
  const daily = { ...mainData, ...(extraData.det || {}) };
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
  ]

  const favItems = [
    { label: 'Favorite Day', value: extraData.fav?.fav_day }, // Directly use extraData.fav
    { label: 'Favorite Mantra', value: extraData.fav?.fav_mantra },
    { label: 'Favorite Stone', value: extraData.fav?.fav_stone },
    { label: 'Favorite Substance', value: extraData.fav?.fav_substone },
  ]

  const descriptionBlocks = [
    extraData.place,
    extraData.fast,
    extraData.lord,
    extraData.mantra
  ];

  return (
    <div className="basic-kundli-charts flex flex-col md:col-span-4">
      <h5 className="text-sm text-center head-wrap md:text-xl text-[#000] font-semibold">
        <span className="text-red-500">"Numerology & Favorability: </span>Everything You Should Know"
      </h5>

      <section className="basic-details-main w-full flex items-center justify-start flex-col gap-6">
        <div className="head-wrap flex flex-col gap-10">
          <div className="p-5 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg text-[#000] border border-orange-300">
            <h3 className="text-lg text-center font-bold text-black mb-2">
              Today's Prediction : {daily?.prediction_date}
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

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-4 text-[#000]">
            {gridItems.map(({ label, value }, i) => (
              <div key={i} className="flex flex-col items-center justify-center p-4 shadow-lg rounded-lg gap-2 bg-gradient-to-r from-[#c54e5a8a] to-[#7042ac8c]">
                <span className="md:text-xl text-center font-semibold">{value}</span>
                <span className="bg-white font-semibold rounded-full px-2 md:px-4 py-1 text-xs md:text-[13px]  ">{label}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {favItems.map(({ label, value }, i) => (
              <div key={i} className="flex flex-col md:flex-row items-center justify-between shadow-lg rounded-lg px-4 py-3">
                <span className="text-[#000]  font-semibold">{label}</span>
                <span className="text-orange-500 font-semibold">{value}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {descriptionBlocks.map((item, i) =>
              item ? (
                <div key={i} className="shadow-xl p-5 rounded-lg bg-purple-100 text-[#000]">
                  <h3 className="text-lg font-bold text-[#7042ac] mb-1">{item?.title} :</h3>
                  <p className="text-sm leading-relaxed">{item?.description}</p>
                </div>
              ) : null
            )}
          </div>
        </div>
      </section>
    </div>
  );
}