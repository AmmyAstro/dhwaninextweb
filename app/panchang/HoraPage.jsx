"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { fetchHoraMuhurat } from "../api/astroFetch";
import dayjs from "dayjs";

const loadIcon = (name) =>  dynamic(() => import("react-icons/fa").then((mod) => mod[name]));
const loadSL = (name) =>  dynamic(() => import("react-icons/sl").then((mod) => mod[name]));
const loadfaa = (name) =>  dynamic(() => import("react-icons/fa6").then((mod) => mod[name]));
const loadio = (name) =>  dynamic(() => import("react-icons/io").then((mod) => mod[name]));
const FaSun = loadIcon("FaSun");
const FaMoon = loadIcon("FaMoon");
const FaSearch = loadIcon("FaSearch");
const SlCalender = loadSL("SlCalender");
const FaLocationDot = loadfaa("FaLocationDot");
const IoIosArrowBack = loadio("IoIosArrowBack");
const IoIosArrowForward = loadio("IoIosArrowForward");

const debounce = (fn, delay = 400) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export default function HoraPage({ initialData }) {
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const [date, setDate] = useState(today);
  const [locationName, setLocationName] = useState("New Delhi");
  const [coords, setCoords] = useState({ lat: 28.6139, lon: 77.209 });
  const [searchText, setSearchText] = useState("New Delhi");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [horaData, setHoraData] = useState(initialData || null);
  const [loading, setLoading] = useState(false);
  const [isUserSearch, setIsUserSearch] = useState(false);

  const getParams = useCallback(
    (customDate = date, customCoords = coords) => {
      const d = new Date(customDate);
      const now = new Date();
      return {
        day: d.getDate(),
        month: d.getMonth() + 1,
        year: d.getFullYear(),
        lat: customCoords.lat,
        lon: customCoords.lon,
        tzone: 5.5,
        hour: now.getHours(),
        min: now.getMinutes(),
      };
    },
    [coords, date]
  );

  const getHoraData = useCallback(async (params) => {
    try {
      setLoading(true);
      const res = await fetchHoraMuhurat(params);
      setHoraData(res?.data || res);
    } catch (err) {
      console.error("❌ Error fetching Hora:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSuggestions = useMemo(
    () =>
      debounce(async (query) => {
        if (query.length < 2) return setSuggestions([]);
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
              query
            )}&addressdetails=1&limit=5`
          );
          const data = await res.json();
          setSuggestions(data);
        } catch {
          setSuggestions([]);
        }
      }),
    []
  );

  const handleInputChange = (e) => {
    const val = e.target.value;
    setSearchText(val);
    setIsUserSearch(true);
    setShowSuggestions(true);
    fetchSuggestions(val);
  };

  const handleSuggestionClick = async (item) => {
    const newCoords = { lat: parseFloat(item.lat), lon: parseFloat(item.lon) };
    setSearchText(item.display_name);
    setCoords(newCoords);
    setLocationName(item.display_name);
    setShowSuggestions(false);
    await getHoraData(getParams(date, newCoords));
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    await getHoraData(getParams());
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newCoords = {
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
          };
          setCoords(newCoords);
          if (!isUserSearch) {
            setLocationName("Current Location");
            getHoraData(getParams(today, newCoords));
          }
        },
        () => console.warn("⚠️ Geolocation denied.")
      );
    }
  }, [today, getParams, getHoraData, isUserSearch]);

  const getCurrentHora = useCallback(() => {
    if (!horaData?.hora) return "Loading...";
    const now = dayjs();
    const all = [...(horaData.hora.day || []), ...(horaData.hora.night || [])];
    for (const item of all) {
      const [start, , end] = item.time.split(" ");
      const startTime = dayjs(`${date} ${start}`, "YYYY-MM-DD HH:mm");
      const endTime = dayjs(`${date} ${end}`, "YYYY-MM-DD HH:mm");
      if (now.isAfter(startTime) && now.isBefore(endTime)) return item.hora;
    }
    return "No running hora";
  }, [horaData, date]);

  const changeDate = async (offset) => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + offset);
    const newDateStr = newDate.toISOString().split("T")[0];
    setDate(newDateStr);
    await getHoraData(getParams(newDateStr, coords));
  };

  const setToday = async () => {
    setDate(today);
    await getHoraData(getParams(today, coords));
  };

  return (
    <div className="kundli-page w-full md:max-w-7xl flex flex-col p-5 gap-5 rounded-2xl shadow-lg items-center my-2 text-black">
      <div className="flex flex-col gap-5 items-center md:w-[95%] w-full sm:pb-8">
        <div className="flex w-full flex-col gap-4 bg-linear-to-r from-pink-100 to-yellow-100 shadow-lg rounded-2xl p-2 sm:p-5">
          <h5 className="text-sm md:text-xl text-black font-semibold text-center">
            <span className="text-purple-600">"HORA MUHURAT CHART:"</span> (AAJ KA HORA)
          </h5>
          <p className="text-sm text-center">
            Hora divides the day & night into 24 planetary hours. Each hour is ruled by a planet influencing that time’s energy. 🌞🌑
          </p>
        </div>

        <div
          className="h-40 rounded-2xl flex flex-col sm:flex-row items-center justify-between relative w-full mx-auto py-2 sm:py-10 px-3 md:px-6 bg-cover bg-center"
          style={{ backgroundImage: "url('/ds-img/cho.jpg')" }}
        >
          <div className="flex sm:flex-col w-full justify-between relative items-start text-sm gap-3 font-semibold text-white">
            <span className="flex items-center gap-2 text-base">
              <FaLocationDot /> {locationName}
            </span>
            <span className="flex items-center gap-2 text-base">
              <SlCalender /> {new Date(date).toLocaleDateString("en-GB")}
            </span>
          </div>

          <form
            onSubmit={handleSearch}
            className="flex sm:flex-col gap-4 z-10 bg-[#0000007b] p-3 rounded-xl items-center"
          >
            <input
              type="date"
              value={date}
              max={today}
              onChange={(e) => setDate(e.target.value)}
              className="border-gray-200 p-1 bg-white px-3 text-sm flex-1 rounded-full"
            />

            <div className="relative flex-1">
              <input
                type="text"
                value={searchText}
                onChange={handleInputChange}
                placeholder="Enter city name"
                className="border-gray-200 p-1 px-3 text-sm w-full rounded-full"
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              />
              {showSuggestions && suggestions.length > 0 && (
                <ul className="absolute z-50 bg-white border max-h-48 overflow-auto w-full rounded shadow-md mt-1">
                  {suggestions.map((item) => (
                    <li
                      key={item.place_id}
                      onClick={() => handleSuggestionClick(item)}
                      className="p-2 hover:bg-gray-200 cursor-pointer text-sm"
                    >
                      {item.display_name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button aria-label="Search Hora Muhurat"
              type="submit"
              className="bg-purple-500 text-white px-4 py-2 rounded-full flex items-center gap-2"
            >
              <FaSearch /> Search
            </button>
          </form>
        </div>

        <div className="flex flex-col gap-3 md:flex-row items-center bg-linear-to-r from-pink-100 to-yellow-100 justify-between py-6 shadow-lg px-1 sm:px-6 mt-2 sm:mt-4 w-full rounded-2xl">
          <div className="flex items-center gap-2">
            <h3 className="font-bold">Current Hora:</h3>
            <p className="px-3 py-2 bg-green-300 rounded-2xl shadow-lg font-bold">
              {getCurrentHora()}
            </p>
          </div>

          <div className="flex items-center gap-1">
            <button aria-label="Previous Date"
              onClick={() => changeDate(-1)}
              className="flex items-center gap-1 rounded-l-2xl bg-yellow-300 px-5 py-2 cursor-pointer"
            >
              <IoIosArrowBack /> <h6 className="font-semibold text-xs md:text-sm">Previous</h6>
            </button>
            <button aria-label="Current Date"
              onClick={setToday}
              className="flex items-center gap-1 bg-yellow-300 px-5 py-2 cursor-pointer rounded-lg"
            >
              <h6 className="font-semibold text-xs md:text-sm">Current</h6>
            </button>
            <button aria-label="Next Date"
              onClick={() => changeDate(1)}
              className="flex items-center gap-1 rounded-r-2xl bg-yellow-300 px-5 py-2 cursor-pointer"
            >
              <h6 className="font-semibold text-xs md:text-sm">Next</h6> <IoIosArrowForward />
            </button>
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
                    <h4 className="font-semibold flex items-center justify-center gap-2 my-3">
                      {type === "day" ? (
                        <FaSun className="text-yellow-400" />
                      ) : (
                        <FaMoon className="text-blue-400" />
                      )}
                      {type === "day" ? "Day" : "Night"} Hora
                    </h4>

                    {horaData?.hora?.[type]?.map((item, i) => {
                      const [start, , end] = item.time.split(" ");
                      const startTime = dayjs(`${date} ${start}`, "YYYY-MM-DD HH:mm");
                      const endTime = dayjs(`${date} ${end}`, "YYYY-MM-DD HH:mm");
                      const now = dayjs();
                      const isRunning =
                        now.isAfter(startTime) && now.isBefore(endTime);

                      return (
                        <div
                          key={i}
                          className={`grid grid-cols-2 text-sm rounded-xl my-2 ${
                            isRunning ? "bg-green-300 font-semibold" : "bg-purple-200"
                          }`}
                        >
                          <p className="px-3 py-2 text-center">{item.hora}</p>
                          <p className="px-3 py-2 text-center">
                            {startTime.format("hh:mm A")} - {endTime.format("hh:mm A")}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="text-xs md:text-sm text-red-400 text-center">
                <span className="font-semibold">Note:</span> Timings are in local time (12-hour format).
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
