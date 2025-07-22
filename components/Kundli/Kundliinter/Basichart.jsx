
'use client';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useGetChartKundliMutation } from '@/app/redux/services/astrologyAPI';
import Basicdetail from './Basicdetail';

export default function Basichart() {
  const formInput = useSelector((state) => state.form);
  const [getChartKundli] = useGetChartKundliMutation();
  const [chartSvgs, setChartSvgs] = useState([]);

  const chartTypes = [
    'chalit',
    'D9',
  ];

  const chartLabels = {
    chalit: 'Lagna / Ascendant / Basic Birth Chart',
    D9: 'Navamsa (Prospects of marriage)',
  };

  useEffect(() => {
    const fetchCharts = async () => {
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
        const results = await Promise.all(
          chartTypes.map(async (chartType) => {
       
            try {
              const res = await getChartKundli({
                chartType, 
                body: formInput, 
              }).unwrap();
              return { type: chartType, svg: res.svg };
            } catch (err) {
              console.error(`❌ Error fetching ${chartType} chart:`, err);
              return { type: chartType, svg: null };
            }
          })
        );
        setChartSvgs(results); 
      }
    };

    fetchCharts();
  }, [formInput]);

  if (!formInput || !formInput.day) {
    return <p className="text-center text-gray-400">Waiting for user data...</p>;
  }

  if (!chartSvgs.length) {
    return <p className="text-center text-gray-500">Loading Kundli Charts...</p>;
  }

  return (
    <div className="basic-kundli-charts flex flex-col gap-6 items-center">
      <div className="text-sm md:text-xl text-white text-center font-bold bg-[#2f1254] rounded-lg px-10 py-2 w-full shadow-lg">
        Dhwani Astro Kundli Birth Chart & Planetary Positions
      </div>

      <div className="lag-nav-chart w-full grid md:grid-cols-2 gap-6">
        {chartSvgs.map((chart) => (
          <div key={chart.type} className="lagna-chart flex flex-col items-center gap-2">
            <h5 className="text-xs md:text-sm text-white bg-[#2f12549e] rounded-full px-6 py-1 capitalize">
              {chartLabels[chart.type] || chart.type}
            </h5>
            <div className="chart-img w-full">
              {chart.svg ? (
                <div
                  className="w-full h-auto object-contain flex items-center justify-center"
                  dangerouslySetInnerHTML={{ __html: chart.svg }}
                />
              ) : (
                <p className="text-center text-red-500">Chart not available</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <Basicdetail />

    </div>
  );
}
