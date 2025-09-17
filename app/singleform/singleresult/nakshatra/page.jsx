
 'use client';

import { useSelector } from 'react-redux';
import useScrollZoom from '@/app/Hooks/scrollZoom';
import { useGetDailyPredMutation } from '@/app/redux/services/astrologyAPI';
import { useAPIFetchMHook } from '@/Hooks/useAPIFetchMHook';

export default function Nakscalc() {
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

  const { mainData: daily, loading, error } = !isFormEmpty
    ? useAPIFetchMHook(useGetDailyPredMutation, formData)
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

  if (!daily || !daily.prediction) {
    return <p className="text-center text-red-500">Failed to fetch prediction.</p>;
  }

  return (
    <div className="basic-kundli-charts flex flex-col md:col-span-4">
      <h5 className="text-sm md:text-xl text-[#000] place-self-center font-semibold">
        <span className="text-red-500">"Nakshatra Prediction </span>"
      </h5>

      <section className="basic-details-main w-full flex flex-col gap-6">
        <div className="head-wrap flex flex-col gap-5">
          <div className="p-5 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg text-[#000] border border-orange-300">
            <div className="flex flex-col md:flex-row gap-5 text-sm items-center justify-center font-semibold">
              <span className="bg-purple-300 px-5 flex w-full md:w-[45%] justify-between items-center text-base py-2 rounded-full text-black">
                <span>Moon Sign:</span>
                <span className="font-bold">{daily.birth_moon_sign}</span>
              </span>
              <span className="bg-purple-300 px-5 flex w-full md:w-[45%] justify-between items-center text-base py-2 rounded-full text-black">
                <span>Nakshatra:</span>
                <span className="font-bold">{daily.birth_moon_nakshatra}</span>
              </span>
            </div>
          </div>

          {Object.entries(daily.prediction).map(([key, value], index) => (
            <div key={index} className="shadow p-5 rounded-lg bg-purple-100 text-[#000]">
              <h3 className="text-lg font-bold text-[#7042ac] capitalize mb-1">
                {key.replace(/_/g, ' ')}:
              </h3>
              <p className="text-sm leading-relaxed">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
