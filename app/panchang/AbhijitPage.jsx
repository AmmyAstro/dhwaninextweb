"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import dayjs from "dayjs";
import { fetchAdvPanchang } from "@/app/api/astroFetch";

// Dynamic icons loader
const loadio = (name) =>
  dynamic(() => import("react-icons/io").then((mod) => mod[name]));
const IoIosArrowBack = loadio("IoIosArrowBack");
const IoIosArrowForward = loadio("IoIosArrowForward");

// debounce helper
const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export default function AbhijitClient({ initialPanchang }) {
  const today = new Date().toISOString().split("T")[0];

  // Use server-side provided data
  const initialAbhijit =
    initialPanchang?.abhijit_muhurta ||
    initialPanchang?.data?.abhijit_muhurta ||
    null;

  const [date, setDate] = useState(today);
  const [coords, setCoords] = useState({ lat: 28.6139, lon: 77.209 });
  const [locationName, setLocationName] = useState("New Delhi");
  const [searchText, setSearchText] = useState("New Delhi");

  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [userTyped, setUserTyped] = useState(false);
  const [loading, setLoading] = useState(false);

  const [abhijitData, setAbhijitData] = useState(initialAbhijit);

  const getParams = useCallback(
    (customDate = date) => {
      const d = new Date(customDate);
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

  const getAbhijitData = async (params) => {
    try {
      setLoading(true);
      const res = await fetchAdvPanchang(params);

      const normalized =
        res?.data?.abhijit_muhurta ||
        res?.abhijit_muhurta ||
        null;

      setAbhijitData(normalized);
    } catch (err) {
      console.error("Client fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Get current location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setCoords({ lat: latitude, lon: longitude });

          if (!userTyped && !initialAbhijit) {
            getAbhijitData({
              ...getParams(today),
              lat: latitude,
              lon: longitude,
            });
          }
        },
        () => {}
      );
    }
  }, []);

  // Fetch only when user changes date/location
  useEffect(() => {
    if (!initialAbhijit && date && coords.lat && coords.lon) {
      getAbhijitData(getParams(date));
    }
  }, [date, coords]);

  const changeDate = (offset) => {
    const d = new Date(date);
    d.setDate(d.getDate() + offset);
    setDate(d.toISOString().split("T")[0]);
  };
  const setToday = () => setDate(today);

  const fetchSuggestions = async (query) => {
    if (query.length < 2) return setSuggestions([]);
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        query
      )}&limit=5`;
      const res = await fetch(url);
      const data = await res.json();
      setSuggestions(data);
    } catch {
      setSuggestions([]);
    }
  };

  const debouncedFetchSuggestions = useMemo(
    () => debounce(fetchSuggestions, 400),
    []
  );

  const handleInputChange = (e) => {
    const val = e.target.value;
    setSearchText(val);
    setUserTyped(true);
    setShowSuggestions(true);
    debouncedFetchSuggestions(val);
  };

  const handleSuggestionClick = (item) => {
    setSearchText(item.display_name);
    setLocationName(item.display_name);
    setCoords({ lat: parseFloat(item.lat), lon: parseFloat(item.lon) });
    setShowSuggestions(false);
  };

  const calcDuration = (start, end) => {
    const s = new Date(`1970-01-01T${start}`);
    const e = new Date(`1970-01-01T${end}`);
    const diff = e - s;
    const hrs = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hrs} hr ${mins} min`;
  };

  const getStatus = () => {
    if (!abhijitData?.start || !abhijitData?.end) return "—";
    const now = dayjs();
    const startTime = dayjs(`${date} ${abhijitData.start}`, "YYYY-MM-DD hh:mm A");
    const endTime = dayjs(`${date} ${abhijitData.end}`, "YYYY-MM-DD hh:mm A");

    if (now.isBefore(startTime)) return "Pending";
    if (now.isAfter(endTime)) return "Over";
    if (now.isAfter(startTime) && now.isBefore(endTime)) return "Running";
    return "—";
  };

  return (
    <div className="kundli-page w-full md:max-w-7xl flex flex-col p-5 gap-5 rounded-2xl shadow-lg items-center my-2 text-black">
      {/* HEADER SECTION */}
      <div className="flex flex-col gap-5 bg-linear-to-r from-pink-100 to-yellow-100 shadow-lg rounded-2xl p-5 w-full text-center">
        <h5 className="text-lg md:text-xl font-semibold text-black">
          <span className="text-red-500">"ABHIJIT MUHURTA:"</span> (AAJ KA ABHIJIT MUHURTA)
        </h5>
        <p className="text-sm">
          The most auspicious time during midday 🌞 — ideal for starting new ventures or rituals.
        </p>
      </div>

      {/* SEARCH + DATE */}
      <div
        className="h-40 rounded-2xl flex flex-col sm:flex-row items-center justify-between relative w-full py-10 px-6 bg-cover bg-center"
        style={{ backgroundImage: "url('/ds-img/cho.jpg')" }}
      >
        <div className="flex sm:flex-col w-full justify-between text-sm font-semibold text-white">
          <span className="text-base">{locationName}</span>
          <span className="text-base">
            {new Date(date).toLocaleDateString("en-GB")}
          </span>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            getAbhijitData(getParams());
          }}
          className="flex sm:flex-col gap-4 bg-[#0000007b] p-3 rounded-xl z-10"
        >
          <input
            type="date"
            value={date}
            max={today}
            onChange={(e) => setDate(e.target.value)}
            className="border-gray-200 p-1 bg-white px-3 text-sm rounded-full"
          />

          <div className="relative">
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
              <ul className="absolute z-50 bg-white border max-h-48 overflow-auto w-full rounded shadow-md mt-1 text-black">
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
            aria-label="Search Abhijit Muhurat"
            type="submit"
            className="bg-purple-500 text-white px-4 py-2 rounded-full"
          >
            Search
          </button>
        </form>
      </div>

      {/* STATUS */}
      <div className="flex flex-col items-center gap-3 md:flex-row bg-green-200 py-6 px-5 rounded-2xl shadow-lg w-full justify-between">
        <div className="flex items-center gap-3">
          <Image src="/ds-img/candles.png" width={40} height={40} alt="Abhijit" />
          <h3 className="font-semibold">Abhijit Muhurat Status:</h3>
          <p className="bg-yellow-300 rounded-xl px-4 py-2 font-bold shadow">
            {getStatus()}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div
            onClick={() => changeDate(-1)}
            className="bg-yellow-300 px-4 py-2 rounded-l-2xl cursor-pointer flex items-center gap-1"
          >
            <IoIosArrowBack /> Prev
          </div>
          <div
            onClick={setToday}
            className="bg-yellow-300 px-4 py-2 rounded-lg cursor-pointer"
          >
            Current
          </div>
          <div
            onClick={() => changeDate(1)}
            className="bg-yellow-300 px-4 py-2 rounded-r-2xl cursor-pointer flex items-center gap-1"
          >
            Next <IoIosArrowForward />
          </div>
        </div>
      </div>

      {/* RESULT */}
      {loading ? (
        <p className="text-center py-5">Loading Abhijit Muhurat...</p>
      ) : abhijitData ? (
        <div className="flex flex-col items-center gap-4 bg-yellow-100 p-5 rounded-2xl shadow-md w-full md:w-[60%] text-center">
          <h4 className="text-red-500 font-semibold text-lg">Today's Abhijit Muhurat</h4>
          <Image src="/ds-img/d2.png" width={100} height={100} alt="muhurta" />
          <div className="flex flex-col gap-2">
            <p className="text-lg font-bold text-purple-700">
              {abhijitData.start} - {abhijitData.end}
            </p>
            <p className="text-base font-semibold">
              Duration: {calcDuration(abhijitData.start, abhijitData.end)}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
