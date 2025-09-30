import { useSelector } from "react-redux";
import { useGetChartKundliMutation } from "@/app/redux/services/astrologyAPI";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";
import { useCallback } from "react";

export default function Charts() {
  const formData = useSelector((state) => state.daUserForm);
  const [getChartKundli] = useGetChartKundliMutation();

  const chartType = ["SUN", "MOON", "D1", "D2", "D3", "D4", "D5", "D7", "D8", "D9", "chalit", "D10", "D12", "D16", "D20", "D24", "D27", "D30", "D40", "D45", "D60",];
  const chartLabels = {
    SUN: "Sun Chart", MOON: "Moon Chart", D1: "Rasi Chart", D2: "Hora (Wealth / Income Chart)", D3: "Drekkana (Relationship with siblings)",
    D4: "Chaturthamsa (Assets)", D5: "Panchamsha Chart", D7: "Saptamsa (Progeny)", D8: "Ashtamansha Chart", D9: "Navamsa (Prospects of marriage)",
    chalit: "Lagna / Ascendant / Basic Birth Chart", D10: "Dasamsa (Profession)", D12: "Dwadasamsa (Native parents / Ancestors)", D16: "Shodasamsa (Travel)",
    D20: "Vimsamsa (Spiritual progress)", D24: "Chaturvimsamsa (Intellectual)", D27: "Saptavimsamsa (Strength / Protection)", D30: "Trimsamsa (Misfortunes)",
    D40: "Khavedamsa (Auspicious time)", D45: "Akshavedamsa (General issues)", D60: "Shashtymsha Chart",
  };

  const mainTrigger = useCallback(
    async (payload) => {
      const results = await Promise.all(
        chartType.map(async (type) => {
          try {
            const finalType = type === "chalit" ? "chalit" : type;
            const res = await getChartKundli({ chartType: finalType, body: payload });
            if (res.error) return { type, svg: null };
            return { type, svg: res.data?.svg ? beautifyKundliSvg(res.data.svg) : null };
          } catch {
            return { type, svg: null };
          }
        })
      );
      return results;
    },
    [getChartKundli] // Only changes if mutation function changes
  );

  const { mainData: chartSvgs, loading, error } = useAPIFetchMHook(mainTrigger, formData);



  if (
    !formData?.day ||
    !formData?.month ||
    !formData?.year ||
    !formData?.hour ||
    !formData?.min ||
    !formData?.lat ||
    !formData?.lon ||
    !formData?.tzone
  ) {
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

  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!chartSvgs || !chartSvgs.length) {
    return <p className="text-center text-red-500">No charts available</p>;
  }

  return (
    <div className="basic-kundli-charts flex flex-col gap-6 items-center">
      <div className="lag-nav-chart w-full grid md:grid-cols-2 gap-6">
        {chartSvgs.map((chart) => (
          <div
            key={chart.type}
            className="lagna-chart flex flex-col items-center gap-2"
          >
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
    </div>
  );
}
