'use client';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useGetChartKundliMutation } from '@/app/redux/services/astrologyAPI';
import Basicdetail from './Basicdetail';


function colorizeKundliSvg(svg) {
  const colorMap = {
    Su: "#ff6f00", Mo: "#800080", Ma: "#ff00fe", Me: "#0000ff",
    Ve: "#034804", Sa: "#a52a2a", Ju: "#aa00ff", Ra: "#f44336",
    Ke: "#008000", Ur: "#ff1f1f",
    1: "#ff0000", 2: "#827717", 3: "#0000ff", 4: "#c51162", 5: "#ff00ff",
    6: "#f57c00", 7: "#800000", 8: "#008000", 9: "#000080", 10: "#ffa500",
    11: "#a52a2a", 12: "#800080",
  };

  return svg.replace(
    /<text([^>]*)>([^<]+)<\/text>/g,
    (match, attrs, inner) => {
      const key = inner.split(/[\s\-]/)[0];
      const fill = colorMap[key] || "#000000";

      attrs = attrs
        .replace(/style="[^"]*"/gi, '')
        .replace(/fill="[^"]*"/gi, '');

      return `<text${attrs} fill="${fill}" style="fill:${fill}">${inner}</text>`;
    }
  );
}

function beautifyKundliSvg(svg) {
  svg = colorizeKundliSvg(svg);

  svg = svg.replace(
    /<svg([^>]*)>/,
    `<svg$1 style="background-color:#f1ebffb3; border-radius: 12px; padding: 9px;">`
  );

  svg = svg.replace(/stroke="black"/gi, `stroke="#FFD700"`);

  svg = svg.replace(/<text([^>]*)>/g, `<text$1 font-size="16" font-weight="600" fill="#333" dx="-4">`);

  svg = svg.replace(
    /<svg([^>]*)width="([^"]+)"([^>]*)height="([^"]+)"([^>]*)>/,
    `<svg$1 viewBox="0 0 350 350"$3$5>`
  );

  return svg;
}

export default function Basichart() {
  const formInput = useSelector((state) => state.form);
  const [getChartKundli] = useGetChartKundliMutation();
  const [chartSvgs, setChartSvgs] = useState([]);

  const chartTypes = ['chalit', 'D9'];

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

     
              const styledSvg = beautifyKundliSvg(res.svg);

              return { type: chartType, svg: styledSvg };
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
        return (
            <div className="flex justify-center flex-col gap-4 items-center h-32">
                <span className="loader-all"></span>
                <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
            </div>
        );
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
 []