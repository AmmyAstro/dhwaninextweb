"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import usePanchHook from "@/app/hooks/usePanchHook";
import { fetchChaughadiya } from "../api/astroFetch";
import AbhijitPage from "../panchang/AbhijitPage";

import {
  FaSun,
  FaMoon,
  FaSearch,
  SlCalender,
  FaLocationDot,
  IoIosArrowBack,
  IoIosArrowForward,
} from "@/app/icons/icons";


export default function ChaughadiyaPage({ initialPanchang = null, initialChaughadiya = null }) {
  const {
    today,
    date,
    setDate,
    coords,
    setCoords,
    searchText,
    locationName,
    setLocationName,
    suggestions,
    showSuggestions,
    setShowSuggestions,
    userTyped,
    handleInputChange,
    handleSuggestionClick,
    getParams,
  } = usePanchHook();

  const [chaughadiyaData, setChaughadiyaData] = useState(initialChaughadiya || null);
  const [loading, setLoading] = useState(false);

  const getChaughadiyaData = useCallback(async (params) => {
    setLoading(true);
    try {
      const res = await fetchChaughadiya(params);
      setChaughadiyaData(res?.data || res);
    } catch (err) {
      console.error("❌ Error fetching Chaughadiya:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // On mount: request geolocation and initial fetch if no user typed
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newCoords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
          setCoords(newCoords);
          if (!userTyped) getChaughadiyaData(getParams(today));
        },
        () => {
          // permission denied - still fetch for default coords if we don't have server data
          if (!initialChaughadiya) getChaughadiyaData(getParams(today));
        }
      );
    } else {
      if (!initialChaughadiya) getChaughadiyaData(getParams(today));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Whenever date or coords change (user triggered), fetch new data
  useEffect(() => {
    if (!date) return;
    getChaughadiyaData(getParams(date));
  }, [date, coords, getParams, getChaughadiyaData]);

  const changeDate = (offset) =>
    setDate((prev) => {
      const d = new Date(prev);
      d.setDate(d.getDate() + offset);
      return d.toISOString().split("T")[0];
    });

  const setToday = () => setDate(today);

  const getCurrentChaughadiya = useCallback(() => {
    if (!chaughadiyaData?.chaughadiya) return "Loading...";
    const now = new Date();
    const toSecs = (t) => {
      const [h, m, s = 0] = t.replace(/\s/g, "").split(":").map(Number);
      return h * 3600 + m * 60 + s;
    };
    const currSecs = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const all = [...(chaughadiyaData.chaughadiya.day || []), ...(chaughadiyaData.chaughadiya.night || [])];
    for (const { time, muhurta } of all) {
      const [start, end] = time.split(" - ").map(toSecs);
      if ((start < end && currSecs >= start && currSecs < end) || (start > end && (currSecs >= start || currSecs < end))) return muhurta;
    }
    return "No muhurta found";
  }, [chaughadiyaData]);

  return (
    <div className="kundli-page w-full md:max-w-7xl flex flex-col p-5 gap-5 rounded-2xl shadow-lg items-center my-2 text-black">
      <div className="flex flex-col gap-5 items-center md:w-[95%] w-full sm:pb-8">
        <div className="flex w-full flex-col gap-4 bg-linear-to-r from-pink-100 to-yellow-100 shadow-lg rounded-2xl p-2 sm:p-5">
          <h5 className="text-sm md:text-xl text-black font-semibold text-center">
            <span className="text-red-500">CHAUGHADIYA CHART:</span> (AAJ KA CHAUGHADIYA)
          </h5>
          <p className="text-sm text-center">Get fast chaughadiya timings for your chosen city.</p>
        </div>

        {/* HEADER + SEARCH */}
        <div
          className="h-40 rounded-2xl flex flex-col sm:flex-row items-center justify-between relative w-full mx-auto py-2 sm:py-10 px-3 md:px-6 bg-cover bg-center"
          style={{ backgroundImage: "url('/ds-img/cho.jpg')" }}
        >
          <div className="flex sm:flex-col w-full justify-between relative items-start text-sm gap-3 font-semibold text-white">
            <span className="flex items-center gap-2 text-base"><FaLocationDot /> {locationName}</span>
            <span className="flex items-center gap-2 text-base"><SlCalender /> {new Date(date).toLocaleDateString("en-GB")}</span>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              getChaughadiyaData(getParams(date));
              setShowSuggestions(false);
            }}
            className="flex sm:flex-col gap-4 z-10 bg-[#0000007b] p-3 rounded-xl items-center"
          >
            <input type="date" value={date} max={today} onChange={(e) => setDate(e.target.value)} className="border-gray-200 p-1 bg-white px-3 text-sm flex-1 rounded-full" />

            <div className="relative flex-1">
              <input type="text" value={searchText} onChange={handleInputChange} placeholder="Enter city name" className="border-gray-200 p-1 px-3 text-sm w-full rounded-full" onFocus={() => setShowSuggestions(true)} onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} />
              {showSuggestions && suggestions?.length > 0 && (
                <ul className="absolute z-50 bg-white border max-h-48 overflow-auto w-full rounded shadow-md mt-1 text-sm">
                  {suggestions.map((item) => (
                    <li key={item.place_id} onClick={() => handleSuggestionClick(item)} className="p-2 hover:bg-gray-200 cursor-pointer">{item.display_name}</li>
                  ))}
                </ul>
              )}
            </div>

            <button aria-label="Search Chaughadiya" type="submit" className="bg-purple-500 text-white px-4 py-2 rounded-full flex items-center gap-2"><FaSearch /> Search</button>
          </form>
        </div>

        {/* CURRENT MUHURTA + CONTROLS */}
        <div className="flex flex-col gap-3 md:flex-row items-center bg-linear-to-r from-pink-100 to-yellow-100 justify-between py-6 shadow-lg px-1 sm:px-6 mt-2 sm:mt-4 w-full rounded-2xl">
          <div className="flex items-center gap-2">
            <h3 className="font-bold">Current Chaughadiya:</h3>
            <p className="px-3 py-2 bg-yellow-300 rounded-2xl shadow-lg font-bold ">{getCurrentChaughadiya()}</p>
          </div>

          <div className="flex items-center gap-1">
            <button aria-label="Previous Date" onClick={() => changeDate(-1)} className="flex items-center gap-1 rounded-l-2xl bg-yellow-300 px-5 py-2 cursor-pointer"><IoIosArrowBack /><h6 className="font-semibold text-xs md:text-sm">Previous</h6></button>
            <button aria-label="Current Date" onClick={() => setDate(today)} className="flex items-center gap-1 bg-yellow-300 px-5 py-2 cursor-pointer rounded-lg"><h6 className="font-semibold text-xs md:text-sm">Current</h6></button>
            <button aria-label="Next Date" onClick={() => changeDate(1)} className="flex items-center gap-1 rounded-r-2xl bg-yellow-300 px-5 py-2 cursor-pointer"><h6 className="font-semibold text-xs md:text-sm">Next</h6><IoIosArrowForward /></button>
          </div>
        </div>

        {/* MAIN CONTENT */}
        {loading ? (
          <p className="text-center py-5 animate-pulse">Loading Chaughadiya...</p>
        ) : (
          chaughadiyaData && (
            <div className="flex flex-col items-center justify-center gap-5 md:w-[90%] w-full shadow-lg p-4 rounded-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
                {["day", "night"].map((type) => (
                  <div key={type}>
                    <h4 className="font-semibold flex items-center justify-center gap-2 my-3">{type === "day" ? <FaSun /> : <FaMoon />} {type === "day" ? "Day" : "Night"} Chaughadiya</h4>
                    {chaughadiyaData?.chaughadiya?.[type]?.map(({ muhurta, time }, i) => {
                      let bg = "bg-green-300";
                      if (["Kaal", "Udveg", "Rog"].includes(muhurta)) bg = "bg-red-400";
                      if (muhurta === "Char") bg = "bg-violet-400";
                      if (muhurta === "Amrit") bg = "bg-green-500";
                      return (
                        <div key={i} className={`grid grid-cols-2 text-sm ${bg} rounded-xl my-2`}>
                          <p className="px-3 py-2 text-center">{muhurta}</p>
                          <p className="px-3 py-2 text-center">{time}</p>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="text-xs md:text-sm text-red-400 text-center"><span className="font-semibold">Note:</span> Timings are in 12-hour local time. In Panchang, day starts & ends at sunrise.</div>
            </div>
          )
        )}
      </div>

      <AbhijitPage inputParams={getParams(date)} initialPanchang={initialPanchang} />
    </div>
  );
}
