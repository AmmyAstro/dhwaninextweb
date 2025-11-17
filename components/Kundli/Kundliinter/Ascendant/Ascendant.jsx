'use client';

import { useAPIFetchMHook } from '@/Hooks/useAPIFetchMHook'; 
import {
  useGetGenAscRepMutation,
  useGetGenNakRepMutation,
} from '@/app/redux/services/astrologyAPI';
import { useSelector } from 'react-redux';
import { useMemo } from 'react'; 
import useScrollZoom from '@/app/hooks/scrollZoom';

export default function AscendantReport() {
  useScrollZoom('.head-wrap'); 

  const formData = useSelector((state) => state.daUserForm); 

  const [getGenAscRep] = useGetGenAscRepMutation(); 
  const [getGenNakRep] = useGetGenNakRepMutation(); 

  const extraTriggersMap = useMemo(() => ({
    nak: getGenNakRep, 
  }), [getGenNakRep]);

  const { mainData: ascData, extraData, loading, error } = useAPIFetchMHook(
    getGenAscRep,
    formData,
    null,
    true,
    '',
    extraTriggersMap 
  );

  const nakData = extraData.nak; 

  const isFormEmpty = (
    !formData?.day ||
    !formData?.month ||
    !formData?.year ||
    !formData?.hour ||
    !formData?.min ||
    !formData?.lat ||
    !formData?.lon ||
    !formData?.tzone
  );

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

  if (error || !ascData || !nakData) { 
    return <p className="text-center text-red-500">{error || 'Failed to load report data.'}</p>;
  }


  return (
    <section className="w-full px-4 py-3 text-black">
      <h5 className="text-sm mb-3 text-center md:text-xl text-black font-semibold head-wrap">
        <span className="text-red-500">"General Ascendant: </span> Report"
      </h5>
      <div className=" bg-purple-100 rounded-2xl text-sm md:text-base px-5 py-3 shadow-lg mb-5">
        <h5 className="text-center md:text-xl text-black font-semibold">
          <span className="text-red-500 text-xl">General Ascendant </span>
        </h5>
        <div className="flex flex-col gap-1 mt-3">
          <div className="flex items-center gap-2">
            <h2 className="font-semibold">Ascendant:</h2>
            <span>{ascData?.asc_report?.ascendant}</span>
          </div>
          <p>{ascData?.asc_report?.report}</p>
        </div>
      </div>

      <div className=" bg-purple-100 rounded-2xl px-5 py-3 shadow-lg text-sm md:text-base">
        <h5 className="text-center md:text-xl text-black font-semibold mb-2">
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