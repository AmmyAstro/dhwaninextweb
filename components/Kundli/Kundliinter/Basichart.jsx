"use client";
import { useState } from 'react';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useGetChartKundliMutation } from '@/app/redux/services/astrologyAPI';
// import Basicdetail from './Basicdetail';



export default function Basichart() {
  const formInput = useSelector((state) => state.form);
  const [svgUrl, setSvgUrl] = useState(null);

  useEffect(() => {
    console.log('✅ Lalkitab - formInput:', formInput);
  }, [formInput]);

  const [getChartKundli, { data, isLoading, isError }] = useGetChartKundliMutation();

  useEffect(() => {
    if (data && data.svg) {
      // Convert SVG string to data URI for embedding as <img src="">
      const svgBase64 = encodeURIComponent(data.svg)
        .replace(/'/g, "%27")
        .replace(/"/g, "%22");

      const dataUrl = `data:image/svg+xml;charset=utf-8,${svgBase64}`;
      setSvgUrl(dataUrl);
    }
  }, [data]);

useEffect(() => {
  if (
    formInput &&
    formInput.day &&
    formInput.month &&
    formInput.year &&
    formInput.hour &&
    formInput.min &&
    formInput.lat &&
    formInput.lon &&
    formInput.tzone
  ) {
    getChartKundli(formInput);
  }
}, [formInput]);

// In return
if (!formInput || !formInput.day) {
  return <p className="text-center text-gray-400">Waiting for user data...</p>;
}

if (isLoading) {
  return <p className="text-center text-gray-500">Loading Lal Kitab...</p>;
}

if (isError) {
  return <p className="text-center text-red-500">Failed to fetch Lal Kitab data.</p>;
}

  console.log('✅ Chalit Chart API Response:', data);

  return (

    <div className="basic-kundli-charts  flex flex-col gap-2 items-center">

      <div className="shine-text text-sm md:text-xl text-[#fff] text-center font- bg-[#2f1254] rounded-lg px-10 py-2 w-full shadow-lg">Dhwani Astro Kundli Birth Chart & Planetry Positions </div>

      <div className="lag-nav-chart w-full grid md:grid-cols-2 grid-cols-1 gap-5">
        <div className="lagna-chart flex flex-col items-center justify-center gap-2">
          <h5 className="text-xs md:text-sm text-[#fff] font- bg-[#2f12549e] rounded-full px-10 py-2">Lagna Chart</h5>
          <div className="chart-img w-full">
            {svgUrl ? (
              <img src={svgUrl} alt="Lagna Chart SVG" className="w-full h-auto object-contain" />
            ) : (
              <p className="text-center text-gray-500">Chart not available</p>
            )}

          </div>
        </div>


      </div>

      {/* <Basicdetail /> */}



    </div>
  );
}

