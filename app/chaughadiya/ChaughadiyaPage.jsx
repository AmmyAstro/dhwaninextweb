"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { fetchChaughadiya } from "../api/astroFetch";
import { FaSun, FaMoon, FaSearch } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { FaLocationDot } from "react-icons/fa6";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import AbhijitPage from "../abhijit/AbhijitPage";
// 🔹 Debounce utility
const debounce = (fn, delay = 400) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export default function ChaughadiyaPage({data, initialData }) {
  useEffect(() => {

    //  console.log("Client Panchang ttttttttttttttttttttttttttttttttt Data:" , abhijitData);


  }, [initialData, data]);
  const [date, setDate] = useState("");
  const [locationName, setLocationName] = useState("New Delhi");
  const [coords, setCoords] = useState({ lat: 28.6139, lon: 77.209 });
  const [searchText, setSearchText] = useState("New Delhi");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [chaughadiyaData, setChaughadiyaData] = useState(initialData || null);
  const [loading, setLoading] = useState(false);
  const [isUserSearch, setIsUserSearch] = useState(false);

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);


   const getParams = useCallback(
     (customDate = date) => {
       const d = new Date(customDate || new Date());
       const now = new Date();
 
       return {
         day: d.getDate(),
         month: d.getMonth() + 1,
         year: d.getFullYear(),
         lat: coords.lat,
         lon: coords.lon,
         tzone: 5.5,
         hour: now.getHours(),
         min: now.getMinutes(),
       };
     },
     [coords, date]
   );


  const getChaughadiyaData = useCallback(async (params) => {
    try {
      setLoading(true);
      const res = await fetchChaughadiya(params);
      setChaughadiyaData(res?.data || res);
    } catch (err) {
      console.error("❌ Error fetching Chaughadiya:", err);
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

  const handleSuggestionClick = (item) => {
    setSearchText(item.display_name);
    setCoords({ lat: parseFloat(item.lat), lon: parseFloat(item.lon) });
    setLocationName(item.display_name);
    setShowSuggestions(false);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    await getChaughadiyaData(buildParams());
  };

  // 🔹 Geolocation + initial data
  useEffect(() => {
    const initDate = today;
    setDate(initDate);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newCoords = {
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
          };
          setCoords(newCoords);
          if (!isUserSearch) getChaughadiyaData(getParams(initDate, newCoords));
        },
        () => console.warn("⚠️ Geolocation denied.")
      );
    }
  }, [today, getParams, getChaughadiyaData, isUserSearch]);

  useEffect(() => {
    if (date) getChaughadiyaData(getParams());
  }, [date, coords, getParams, getChaughadiyaData]);

  // 🔹 Compute Current Chaughadiya
  const getCurrentChaughadiya = useCallback(() => {
    if (!chaughadiyaData?.chaughadiya) return "Loading...";
    const now = new Date();
    const toSecs = (t) => {
      const [h, m, s = 0] = t.replace(/\s/g, "").split(":").map(Number);
      return h * 3600 + m * 60 + s;
    };
    const currSecs = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const all = [
      ...(chaughadiyaData.chaughadiya.day || []),
      ...(chaughadiyaData.chaughadiya.night || []),
    ];
    for (const { time, muhurta } of all) {
      const [start, end] = time.split(" - ").map(toSecs);
      if (
        (start < end && currSecs >= start && currSecs < end) ||
        (start > end && (currSecs >= start || currSecs < end))
      )
        return muhurta;
    }
    return "No muhurta found";
  }, [chaughadiyaData]);

  // 🔹 Date Navigation
  const changeDate = (offset) => {
    const d = new Date(date);
    d.setDate(d.getDate() + offset);
    setDate(d.toISOString().split("T")[0]);
  };

  const setToday = () => setDate(today);

  // 🔹 UI Rendering
  return (
    <div className="kundli-page w-full md:max-w-7xl flex flex-col p-5 gap-5 rounded-2xl shadow-lg items-center my-2 text-black">
      <div className="flex flex-col gap-5 items-center md:w-[95%] w-full sm:pb-8">
        {/* Header */}
        <div className="flex w-full flex-col gap-4 bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-2xl p-2 sm:p-5">
          <h5 className="text-sm md:text-xl text-black font-semibold text-center">
            <span className="text-red-500">"CHAUGHADIYA CHART:"</span> (AAJ KA CHAUGHADIYA)
          </h5>
          <p className="text-sm text-center">
            Chaughadiya divides the day and night into 8 parts, each ruled by planets.
            Shubh, Amrit, Labh = auspicious 🌞 | Kaal, Rog, Udveg = inauspicious 🌑.
          </p>
        </div>

        {/* Search Section */}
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

            <button
              type="submit"
              className="bg-purple-500 text-white px-4 py-2 rounded-full flex items-center gap-2"
            >
              <FaSearch /> Search
            </button>
          </form>
        </div>

        {/* Current Chaughadiya */}
        <div className="flex flex-col gap-3 md:flex-row items-center bg-purple-200 justify-between py-6 shadow-lg px-1 sm:px-6 mt-2 sm:mt-4 w-full rounded-2xl">
          <div className="flex items-center gap-2">
            <h3 className="font-bold">Current Chaughadiya:</h3>
            <p className="px-3 py-2 bg-yellow-300 rounded-2xl shadow-lg font-bold ">
              {getCurrentChaughadiya()}
            </p>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => changeDate(-1)}
              className="flex items-center gap-1 rounded-l-2xl bg-yellow-300 px-5 py-2 cursor-pointer"
            >
              <IoIosArrowBack /> <h6 className="font-semibold text-xs md:text-sm">Previous</h6>
            </button>
            <button
              onClick={setToday}
              className="flex items-center gap-1 bg-yellow-300 px-5 py-2 cursor-pointer rounded-lg"
            >
              <h6 className="font-semibold text-xs md:text-sm">Current</h6>
            </button>
            <button
              onClick={() => changeDate(1)}
              className="flex items-center gap-1 rounded-r-2xl bg-yellow-300 px-5 py-2 cursor-pointer"
            >
              <h6 className="font-semibold text-xs md:text-sm">Next</h6> <IoIosArrowForward />
            </button>
          </div>
        </div>

        {/* Render Chaughadiya */}
        {loading ? (
          <p className="text-center py-5">Loading Chaughadiya...</p>
        ) : (
          chaughadiyaData && (
            <div className="flex flex-col items-center justify-center gap-5 md:w-[90%] w-full shadow-lg p-4 rounded-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
                {["day", "night"].map((type) => (
                  <div key={type}>
                    <h4 className="font-semibold flex items-center justify-center gap-2 my-3">
                      {type === "day" ? (
                        <FaSun className="text-yellow-400" />
                      ) : (
                        <FaMoon className="text-blue-400" />
                      )}{" "}
                      {type === "day" ? "Day" : "Night"} Chaughadiya
                    </h4>
                    {chaughadiyaData?.chaughadiya?.[type]?.map(({ muhurta, time }, i) => {
                      let bg = "bg-green-300";
                      if (["Kaal", "Udveg", "Rog"].includes(muhurta)) bg = "bg-red-400";
                      if (muhurta === "Char") bg = "bg-violet-400";
                      if (muhurta === "Amrit") bg = "bg-green-500";
                      return (
                        <div
                          key={i}
                          className={`grid grid-cols-2 text-sm ${bg} rounded-xl my-2`}
                        >
                          <p className="px-3 py-2 text-center">{muhurta}</p>
                          <p className="px-3 py-2 text-center">{time}</p>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="text-xs md:text-sm text-red-400 text-center">
                <span className="font-semibold">Note:</span> Timings are in 12-hour local time.
                In Panchang, day starts & ends at sunrise.
              </div>
            </div>
          )
        )}
      </div>

      <AbhijitPage inputParams={getParams()} initialData={data} />
    </div>
  );
}
