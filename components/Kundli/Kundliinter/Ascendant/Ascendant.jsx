'use client';

import useScrollZoom from '@/app/Hooks/scrollZoom';
import { useAPIFetchMHook } from '@/Hooks/useAPIFetchMHook';
import {
  useGetGenAscRepMutation,
  useGetGenNakRepMutation,
} from '@/app/redux/services/astrologyAPI';
import { useSelector } from 'react-redux';

export default function AscendantReport() {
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

  const { mainData: ascData, extraData, loading, error } = !isFormEmpty
    ? useAPIFetchMHook(
        useGetGenAscRepMutation,
        formData,
        null,
        true,
        '',
        [useGetGenNakRepMutation]
      )
    : { mainData: null, extraData: [], loading: false, error: null };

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

  if (error || !ascData || !extraData[0]) {
    return <p className="text-center text-red-500">{error || 'Failed to load report data.'}</p>;
  }

  const nakData = extraData[0];

  return (
    <section className="w-full px-4 py-6 text-black">
      {/* Ascendant Report */}
      <div className="border border-purple-100 rounded-lg text-sm px-5 py-3 shadow-lg mb-5">
        <h5 className="text-center md:text-xl text-[#000] font-semibold">
          <span className="text-red-500 text-xl">General Ascendant: </span>Report
        </h5>
        <div className="flex flex-col gap-1 mt-3">
          <div className="flex items-center gap-2">
            <h2 className="font-semibold">Ascendant:</h2>
            <span>{ascData?.asc_report?.ascendant}</span>
          </div>
          <p>{ascData?.asc_report?.report}</p>
        </div>
      </div>

      {/* Nakshatra Report */}
      <div className="border border-purple-100 rounded-lg px-5 py-3 shadow-lg text-sm">
        <h5 className="text-center md:text-xl text-[#000] font-semibold mb-2">
          <span className="text-red-500 text-xl">General Nakshatra: </span>Report
        </h5>
        {['physical', 'character', 'education', 'family', 'health'].map((key) => (
          <div key={key} className="mb-4">
            <h2 className="font-semibold capitalize">{key}:</h2>
            {nakData[key]?.map((item, idx) => (
              <p key={idx}>{item}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
