"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import dayjs from "dayjs";
import { fetchHoraMuhurat } from "../api/astroFetch";
import usePanchHook from "../hooks/usePanchHook";
import {
  FaSun,
  FaMoon,
  FaSearch,
  SlCalender,
  FaLocationDot,
  IoIosArrowBack,
  IoIosArrowForward,
} from "@/app/icons/icons";
import usePanchHook from "../../Hooks/usePanchHook";


export default function HoraPage({ initialHora = null }) {
  const {
    today,
    date,
    setDate,
    coords,
    setCoords,
    searchText,
    setSearchText,
    locationName,
    setLocationName,
    suggestions,
    showSuggestions,
    setShowSuggestions,
    userTyped,
    setUserTyped,
    handleInputChange,
    handleSuggestionClick,
    getParams,
  } = usePanchHook();
// testing
  const [horaData, setHoraData] = useState(initialHora?.hora ? initialHora : initialHora?.data || initialHora);
  const [loading, setLoading] = useState(false);

  const getHoraData = useCallback(async (params) => {
    setLoading(true);
    try {
      const res = await fetchHoraMuhurat(params);
      setHoraData(res?.data || res);
    } catch (err) {
      console.error("❌ Error fetching Hora:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newCoords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
          setCoords(newCoords);
          if (!userTyped && !initialHora) getHoraData(getParams(today, newCoords));
        },
        () => {}
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!initialHora && coords.lat) getHoraData(getParams());
  }, [date, coords, getHoraData, getParams, initialHora]);

  const changeDate = async (offset) => {
    setDate((prev) => {
      const d = new Date(prev);
      d.setDate(d.getDate() + offset);
      const newDate = d.toISOString().split("T")[0];
      // trigger fetch after state update via effect above
      return newDate;
    });
  };

  const setToday = () => setDate(today);

  const getCurrentHora = useCallback(() => {
    if (!horaData?.hora) return "Loading...";
    const now = dayjs();
    const entries = [...(horaData.hora.day || []), ...(horaData.hora.night || [])];
    for (const item of entries) {
      // item.time like "06:00 - 07:00" or similar
      const [start, , end] = item.time.split(" ");
      const startTime = dayjs(`${date} ${start}`, "YYYY-MM-DD HH:mm");
      const endTime = dayjs(`${date} ${end}`, "YYYY-MM-DD HH:mm");
      if (now.isAfter(startTime) && now.isBefore(endTime)) return item.hora;
    }
    return "No running hora";
  }, [horaData, date]);

  return (
    <div className="kundli-page w-full md:max-w-7xl flex flex-col p-5 gap-5 rounded-2xl shadow-lg items-center my-2 text-black">
      <div className="flex flex-col gap-5 items-center md:w-[95%] w-full">
        <div className="flex flex-col gap-4 bg-linear-to-r from-pink-100 to-yellow-100 shadow-lg rounded-2xl p-4">
          <h5 className="text-sm md:text-xl text-black font-semibold text-center">
            <span className="text-purple-600">HORA MUHURAT CHART:</span> (AAJ KA HORA)
          </h5>
          <p className="text-sm text-center">Hora divides the day & night into 24 planetary hours.</p>
        </div>

        <div className="h-40 rounded-2xl flex flex-col sm:flex-row items-center justify-between relative w-full py-8 px-4 bg-cover bg-center" style={{ backgroundImage: "url('/ds-img/cho.jpg')" }}>
          <div className="flex sm:flex-col w-full justify-between text-sm font-semibold text-white">
            <span className="flex items-center gap-2 text-base"><FaLocationDot /> {locationName}</span>
            <span className="flex items-center gap-2 text-base"><SlCalender /> {new Date(date).toLocaleDateString("en-GB")}</span>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); getHoraData(getParams()); }} className="flex sm:flex-col gap-3 bg-[#0000007b] p-3 rounded-xl">
            <input type="date" value={date} max={today} onChange={(e) => setDate(e.target.value)} className="bg-white text-black px-3 py-1 rounded-full" />
            <div className="relative">
              <input type="text" value={searchText} onChange={handleInputChange} placeholder="Enter city name" className="bg-white text-black px-3 py-1 rounded-full" onFocus={() => setShowSuggestions(true)} onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} />
              {showSuggestions && suggestions?.length > 0 && (
                <ul className="absolute z-50 bg-white border max-h-48 overflow-auto w-full rounded shadow-md mt-1 text-black">
                  {suggestions.map((item) => (
                    <li key={item.place_id} onClick={() => handleSuggestionClick(item)} className="p-2 hover:bg-gray-200 cursor-pointer text-sm">{item.display_name}</li>
                  ))}
                </ul>
              )}
            </div>
            <button className="bg-purple-500 text-white px-4 py-2 rounded-full flex items-center gap-2"><FaSearch /> Search</button>
          </form>
        </div>

        <div className="flex flex-col md:flex-row items-center bg-linear-to-r from-pink-100 to-yellow-100 justify-between py-6 px-4 rounded-2xl shadow-lg w-full">
          <div className="flex items-center gap-2">
            <h3 className="font-bold">Current Hora:</h3>
            <p className="px-3 py-2 bg-green-300 rounded-xl shadow font-bold">{getCurrentHora()}</p>
          </div>

          <div className="flex items-center gap-1">
            <button onClick={() => changeDate(-1)} className="flex items-center bg-yellow-300 px-4 py-2 rounded-l-xl cursor-pointer"><IoIosArrowBack /> Previous</button>
            <button onClick={setToday} className="bg-yellow-300 px-4 py-2">Current</button>
            <button onClick={() => changeDate(1)} className="flex items-center bg-yellow-300 px-4 py-2 rounded-r-xl cursor-pointer">Next <IoIosArrowForward /></button>
          </div>
        </div>

        {loading ? (
          <p className="text-center py-5">Loading Hora Chart...</p>
        ) : (
          horaData && (
            <div className="flex flex-col items-center justify-center gap-5 md:w-[90%] w-full shadow-lg p-4 rounded-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
                {["day", "night"].map((type) => (
                  <div key={type}>
                    <h4 className="font-semibold flex items-center justify-center gap-2 my-3">{type === "day" ? <FaSun /> : <FaMoon />} {type === "day" ? "Day" : "Night"} Hora</h4>
                    {horaData?.hora?.[type]?.map((item, i) => {
                      const [start, , end] = item.time.split(" ");
                      const startTime = dayjs(`${date} ${start}`, "YYYY-MM-DD HH:mm");
                      const endTime = dayjs(`${date} ${end}`, "YYYY-MM-DD HH:mm");
                      const now = dayjs();
                      const isRunning = now.isAfter(startTime) && now.isBefore(endTime);
                      return (
                        <div key={i} className={`grid grid-cols-2 text-sm rounded-xl my-2 ${isRunning ? "bg-green-300 font-semibold" : "bg-purple-200"}`}>
                          <p className="px-3 py-2 text-center">{item.hora}</p>
                          <p className="px-3 py-2 text-center">{startTime.format("hh:mm A")} - {endTime.format("hh:mm A")}</p>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="text-xs md:text-sm text-red-400 text-center"><span className="font-semibold">Note:</span> Timings are in local time (12-hour format).</div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
