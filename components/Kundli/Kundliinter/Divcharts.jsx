
'use client';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useGetChartKundliMutation } from '@/app/redux/services/astrologyAPI';
import Basicdetail from './Basicdetail';

export default function Charts() {
    const formInput = useSelector((state) => state.form);
    const [getChartKundli] = useGetChartKundliMutation();
    const [chartSvgs, setChartSvgs] = useState([]);

    const chartTypes = [
        'SUN',
        'MOON',
        'D1',
        'D2',
        'D3',
        'D4',
        'D5',
        'D7',
        'D8',
        'D9',
        'chalit',
        'D10',
        'D12',
        'D16',
        'D20',
        'D24',
        'D27',
        'D30',
        'D40',
        'D45',
        'D60',
    ];

    const chartLabels = {
        SUN: 'Sun Chart',
        MOON: 'Moon Chart',
        D1: 'Rasi Chart',
        D2: 'Hora (Wealth / Income Chart)',
        D3: 'Drekkana (Relationship with siblings)',
        D4: 'Chaturthamsa (Assets)',
        D5: 'Panchamsha Chart',
        D7: 'Saptamsa (Progeny)',
        D8: 'Ashtamansha Chart',
        D9: 'Navamsa (Prospects of marriage)',
        chalit: 'Lagna / Ascendant / Basic Birth Chart',
        D10: 'Dasamsa (Profession)',
        D12: 'Dwadasamsa (Native parents / Ancestors)',
        D16: 'Shodasamsa (Travel)',
        D20: 'Vimsamsa (Spiritual progress) Chart',
        D24: 'Chaturvimsamsa (Intellectual) Chart',
        D27: 'Saptavimsamsa (Strength / Protection)',
        D30: " Trimsamsa (Misfortunes) Chart",
        D40: " Khavedamsa (Auspicious time) Chart",
        D45: " Akshavedamsa (General issues) Chart",
        D60: " Shashtymsha Chart",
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
            {/* <div className="text-sm md:text-xl text-white text-center font-bold bg-[#2f1254] rounded-lg px-10 py-2 w-full shadow-lg">
        Dhwani Astro Kundli Birth Chart & Planetary Positions
      </div> */}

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

            {/* <Basicdetail /> */}

        </div>
    );
}
