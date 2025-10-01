'use client';

import useScrollZoom from '@/app/Hooks/scrollZoom';
import { useGetYogDashaMutation, useGetCrtYogDMutation } from '@/app/redux/services/astrologyAPI';
import { useSelector } from 'react-redux';
import { useEffect, useState, useCallback } from 'react';

export default function Yoginidasha() {
  useScrollZoom('.head-wrap');

  const formData = useSelector((state) => state.daUserForm);

  const [GetYogDasha] = useGetYogDashaMutation();
  const [getCrtYog] = useGetCrtYogDMutation();

  const [majorYogData, setMajorYogData] = useState(null);
  const [currentYogData, setCurrentYogData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Validate payload
  const payload = useCallback(() => {
    if (
      !formData ||
      !formData.day ||
      !formData.month ||
      !formData.year ||
      !formData.hour ||
      !formData.min
    )
      return null;

    return {
      day: Number(formData.day),
      month: Number(formData.month),
      year: Number(formData.year),
      hour: Number(formData.hour),
      min: Number(formData.min),
      lat: Number(formData.lat || 0),
      lon: Number(formData.lon || 0),
      tzone: Number(formData.tzone || 5.5),
    };
  }, [formData]);

  useEffect(() => {
    const fetchData = async () => {
      const pl = payload();
      if (!pl) return;

      setLoading(true);
      setError(null);

      try {
        // Fetch both APIs concurrently
        const [majorRes, currentRes] = await Promise.all([
          GetYogDasha(pl).unwrap(),
          getCrtYog(pl).unwrap(),
        ]);

        setMajorYogData(majorRes || []);
        setCurrentYogData(currentRes || null);
      } catch (err) {
        // console.error('❌ Yogini Dasha Fetch Error:', err);
        setError('Failed to load Yogini Dasha data.');
        setMajorYogData(null);
        setCurrentYogData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [GetYogDasha, getCrtYog, payload]);

  if (!payload()) {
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

  if (error || !majorYogData || !currentYogData) {
    return <p className="text-center text-red-500">{error || 'Failed to load Yogini Dasha data.'}</p>;
  }

  return (
    <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">
      {/* MAJOR YOGINI DASHA */}
      <div className="kundli-items-box-side w-full flex flex-col md:grid md:grid-cols-4 gap-5 py-1">
        <div className="basic-kundli-charts flex flex-col gap-2 md:col-span-4 items-center">
          <h5 className="text-sm md:text-xl text-[#000] font-semibold head-wrap">
            <span className="text-red-500">"Major Yogini Dasha </span> Report"
          </h5>
          <div className="text-[#000] w-full">
            <div className="basic-box flex flex-col gap-1 w-full">
              <div className="pl-ul grid grid-cols-5 bg-purple-400 rounded-lg px-5 py-2">
                <h5 className="text-sm font-semibold">Dasha Id</h5>
                <h5 className="text-sm font-semibold">Dasha Name</h5>
                <h5 className="text-sm font-semibold">Start Date</h5>
                <h5 className="text-sm font-semibold">End Date</h5>
                <h5 className="text-sm font-semibold">Duration</h5>
              </div>
              {Array.isArray(majorYogData) &&
                majorYogData.map((item, i) => (
                  <div
                    key={i}
                    className="basic-card grid grid-cols-5 gap-4 bg-purple-200 rounded-lg px-5 py-2"
                  >
                    <span className="text-xs md:text-sm">{item.dasha_id}</span>
                    <span className="text-xs md:text-sm">{item.dasha_name}</span>
                    <span className="text-xs md:text-sm">{item.start_date}</span>
                    <span className="text-xs md:text-sm">{item.end_date}</span>
                    <span className="text-xs md:text-sm">{item.duration}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* CURRENT YOGINI DASHA */}
      <div className="p-4 space-y-4 w-full">
        <div className="border flex flex-col rounded-xl p-4 shadow-md text-[#000]">
          <h5 className="text-sm md:text-xl text-[#000] font-semibold text-center head-wrap">
            <span className="text-red-500">"Current Yogini Dasha </span> Report"
          </h5>

          <div className="flex flex-col md:flex-row text-sm md:text-base items-start md:items-center justify-between gap-6">
            {['major_dasha', 'sub_dasha', 'sub_sub_dasha'].map((key) => {
              const dasha = currentYogData[key];
              return dasha ? (
                <div key={key} className="flex flex-col">
                  <h2 className="text-lg font-semibold mt-4 capitalize">{key.replace('_', ' ')}:</h2>
                  <span className="flex items-center gap-1">
                    <h3>Dasha Id :</h3> <span>{dasha.dasha_id}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <h3>Dasha Name :</h3> <span>{dasha.dasha_name}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <h3>Start Date :</h3> <span>{dasha.start_date}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <h3>End Date :</h3> <span>{dasha.end_date}</span>
                  </span>
                </div>
              ) : null;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
