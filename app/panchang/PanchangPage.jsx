"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { SlCalender } from "react-icons/sl";
import Image from "next/image";
import { fetchAdvPanchang } from "../api/astroFetch";
import ChaughadiyaPage from "../chaughadiya/ChaughadiyaPage";
import HoraPage from "../hora/HoraPage";

const PanchangPage = ({ data, chaughadiyaData, horaData}) => {


useEffect(()=>{


  // console.log("Client Panchang qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq Data:", abhijitData);


},[ data, chaughadiyaData, horaData]);

  const [panchangData, setPanchangData] = useState(data || null);

  const [panchTab, setPanchTab] = useState("chaugadiya");
  const [date, setDate] = useState("");
  const [coords, setCoords] = useState({ lat: 28.6139, lon: 77.209 });
  const [searchText, setSearchText] = useState("New Delhi");
  const [locationName, setLocationName] = useState("New Delhi");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [userTyped, setUserTyped] = useState(false);
  const [loading, setLoading] = useState(false);

  const getToday = () => new Date().toISOString().split("T")[0];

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

  // 🧾 Client Fetch (used when user changes date or location)
  const fetchPanchang = async (params) => {
    console.log("📡 Panchang Params:", params);
    try {
      setLoading(true);
      const res = await fetchAdvPanchang(params);
      setPanchangData(res?.data || res);
    } catch (err) {
      console.error("❌ Panchang Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // 🌍 Get user geolocation
  useEffect(() => {
    const today = getToday();
    setDate(today);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setCoords({ lat: latitude, lon: longitude });
          if (!userTyped) {
            setLocationName("Current Location");
            setSearchText("Current Location");
          }
        },
        (err) => console.warn("⚠️ Geolocation denied:", err)
      );
    }
  }, []);

  // 🔁 Auto-fetch when date or coords change (after hydration)
  useEffect(() => {
    if (date && coords.lat && coords.lon) fetchPanchang(getParams());
  }, [date, coords, getParams]);

  // 🌐 Debounced search logic (unchanged)
  const debounce = (fn, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  };

  const fetchSuggestions = async (query) => {
    if (query.length < 2) return setSuggestions([]);
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        query
      )}&limit=5`;
      const res = await fetch(url);
      const json = await res.json();
      setSuggestions(json);
    } catch (error) {
      console.error("Error fetching location suggestions:", error);
    }
  };

  const debouncedFetchSuggestions = useMemo(
    () => debounce(fetchSuggestions, 400),
    []
  );

  const handleInputChange = (e) => {
    const val = e.target.value;
    setSearchText(val);
    setShowSuggestions(true);
    setUserTyped(true);
    debouncedFetchSuggestions(val);
  };

  const handleSuggestionClick = (item) => {
    setCoords({ lat: parseFloat(item.lat), lon: parseFloat(item.lon) });
    setSearchText(item.display_name);
    setLocationName(item.display_name);
    setShowSuggestions(false);
    setUserTyped(true);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPanchang(getParams());
    setLocationName(searchText);
    setShowSuggestions(false);
  };
  
  
    const SectionBlock = ({ title, data }) => (
      <div className="w-full shadow-lg border-gray-300 rounded-lg px-5 py-3 bg-purple-50">
        <h2 className="font-semibold text-center text-lg text-purple-700 mb-2">
          {title}
        </h2>
        <div className="space-y-2">
          {Object.entries(data).map(([key, value]) => (
            <div
              key={key}
              className="grid grid-cols-2 text-sm bg-purple-100 rounded px-2 py-1"
            >
              <div className="font-semibold text-purple-600 text-center capitalize">
                {key.replace(/_/g, " ")}
              </div>
              <div className="text-center">
                {typeof value === "boolean" ? (value ? "Yes" : "No") : value || "—"}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  
    const panchArray = [
      {
        id: "chaugadiya",
        label: "Chaughadiya Muhurata",
        src: "/ds-img/kundli.webp",
        component: <ChaughadiyaPage inputParams={getParams()}  initialData={chaughadiyaData}  data={data} />,
      },
      {
        id: "hora",
        label: "Hora Muhurata",
        src: "/ds-img/compass.png",
        component: <HoraPage inputParams={getParams()} initialData={horaData}  />,
      },
    ];
  
    return (
      <div className="w-full md:max-w-7xl flex flex-col gap-5 items-center my-5">
        {/* Header */}
        <div className="w-full bg-linear-to-r from-pink-100 to-yellow-100 shadow-md p-5 rounded-lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <Image
              src="/ds-img/ganeshji.png"
              alt="ganesh ji"
              width={100}
              height={100}
              className="hidden md:block w-40 h-40 object-contain"
            />
            <div className="flex flex-col text-sm text-gray-800 gap-2 text-center md:text-left">
              <h5 className="text-xl font-semibold">
                <span className="text-red-500">Today's Panchang:</span> (Aaj Ka Panchang)
              </h5>
              <p>
                Panchang is the Hindu calendar followed by Vedic astrology, providing
                details on Tithis, auspicious and inauspicious timings.
              </p>
            </div>
          </div>
        </div>
  
        {/* Search */}
        <div
          className="relative md:w-[90%] w-[95%] bg-cover bg-center rounded-2xl p-6 shadow-lg text-white"
          style={{ backgroundImage: "url('/ds-img/cho.jpg')" }}
        >
          <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
            <span className="flex items-center gap-2">{locationName}</span>
            <span className="flex items-center gap-2">
              <SlCalender />{" "}
              {new Date(date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
  
          <form
            onSubmit={handleSearch}
            className="mt-5 flex flex-col sm:flex-row items-center gap-4"
          >
            <input
              type="date"
              value={date}
              max={getToday()}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-full px-4 py-2 text-black bg-white focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                value={searchText}
                onChange={handleInputChange}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Enter city name"
                className="rounded-full px-4 py-2 text-black w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
              {showSuggestions && suggestions.length > 0 && (
                <ul className="absolute z-50 bg-white text-black border rounded-md mt-1 max-h-48 overflow-auto shadow-md w-full">
                  {suggestions.map((item) => (
                    <li
                      key={item.place_id}
                      className="px-3 py-2 hover:bg-gray-200 cursor-pointer text-sm"
                      onClick={() => handleSuggestionClick(item)}
                    >
                      {item.display_name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button
              type="submit"
              className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-full text-white transition-all"
            >
              Get Panchang
            </button>
          </form>
        </div>
  
        {/* Results */}
        {loading && <p className="text-purple-600 mt-5">Loading Panchang...</p>}
  
   {panchangData && !loading && (
    <div className="bg-white rounded-2xl text-black shadow-lg p-5 md:w-[90%] w-[95%] mt-4">
      {/* ☀️ Sunrise / Sunset */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-black">
        {["sunrise", "sunset", "moonrise", "moonset"].map((key) => (
          <div key={key} className="bg-purple-100 rounded-lg py-3 shadow">
            <p className="font-semibold capitalize">{key}</p>
            <p className="text-purple-700 font-bold">{panchangData[key] || "—"}</p>
          </div>
        ))}
      </div>
  
      {/* 🌤️ Day & Basic Info */}
      <div className="grid sm:grid-cols-2 gap-4 mt-5 text-sm">
        <div className="bg-purple-50 border-gray-300 rounded-lg p-3 shadow-lg">
          <h3 className="font-semibold text-center text-lg text-purple-700 mb-2">Day Information</h3>
          <div className="space-y-1">
            <p className="grid grid-cols-2 text-sm bg-purple-100 rounded px-2 py-1"><strong className="font-semibold text-purple-600 text-center capitalize">Day:</strong> {panchangData.day || "—"}</p>
            <p className="grid grid-cols-2 text-sm bg-purple-100 rounded px-2 py-1"><strong className="font-semibold text-purple-600 text-center capitalize">Ayana:</strong> {panchangData.ayana || "—"}</p>
            <p className="grid grid-cols-2 text-sm bg-purple-100 rounded px-2 py-1"><strong className="font-semibold text-purple-600 text-center capitalize">Ritu:</strong> {panchangData.ritu || "—"}</p>
            <p className="grid grid-cols-2 text-sm bg-purple-100 rounded px-2 py-1"><strong className="font-semibold text-purple-600 text-center capitalize">Sun Sign:</strong> {panchangData.sun_sign || "—"}</p>
            <p className="grid grid-cols-2 text-sm bg-purple-100 rounded px-2 py-1"><strong className="font-semibold text-purple-600 text-center capitalize">Moon Sign:</strong> {panchangData.moon_sign || "—"}</p>
            <p className="grid grid-cols-2 text-sm bg-purple-100 rounded px-2 py-1"><strong className="font-semibold text-purple-600 text-center capitalize">Paksha:</strong> {panchangData.paksha || "—"}</p>
          </div>
        </div>
  
        <div className="bg-purple-50 border-gray-300 rounded-lg p-3 shadow-lg">
          <h3 className="font-semibold text-center text-lg text-purple-700 mb-2">Calendar Info</h3>
          <div className="space-y-1">
            <p className="grid grid-cols-2 text-sm bg-purple-100 rounded px-2 py-1"><strong className="font-semibold text-purple-600 text-center capitalize">Shaka Samvat:</strong> {panchangData.shaka_samvat} ({panchangData.shaka_samvat_name})</p>
            <p className="grid grid-cols-2 text-sm bg-purple-100 rounded px-2 py-1"><strong className="font-semibold text-purple-600 text-center capitalize">Vikram Samvat:</strong> {panchangData.vikram_samvat} ({panchangData.vikram_samvat_name})</p>
            <p className="grid grid-cols-2 text-sm bg-purple-100 rounded px-2 py-1"><strong className="font-semibold text-purple-600 text-center capitalize">Disha Shool:</strong> {panchangData.disha_shool}</p>
            <p className="grid grid-cols-2 text-sm bg-purple-100 rounded px-2 py-1"><strong className="font-semibold text-purple-600 text-center capitalize">Disha Shool Remedies:</strong> {panchangData.disha_shool_remedies}</p>
          </div>
        </div>
      </div>
  
      {/* 🕐 Important Kaal & Muhurta */}
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {panchangData.rahukaal && (
          <SectionBlock title="Rahukaal" data={panchangData.rahukaal} />
        )}
        {panchangData.yamghant_kaal && (
          <SectionBlock title="Yamghant Kaal" data={panchangData.yamghant_kaal} />
        )}
        {panchangData.guliKaal && (
          <SectionBlock title="Gulikaal" data={panchangData.guliKaal} />
        )}
        {panchangData.abhijit_muhurta && (
          <SectionBlock title="Abhijit Muhurta" data={panchangData.abhijit_muhurta} />
        )}
      </div>
  
      {/* 🌙 Tithi, Nakshatra, Yog, Karan */}
      <div className="grid sm:grid-cols-2 gap-6 mt-6">
        {panchangData.tithi?.details && (
          <SectionBlock title="Tithi Details" data={panchangData.tithi.details} />
        )}
        {panchangData.nakshatra?.details && (
          <SectionBlock title="Nakshatra Details" data={panchangData.nakshatra.details} />
        )}
        {panchangData.yog?.details && (
          <SectionBlock title="Yog Details" data={panchangData.yog.details} />
        )}
        {panchangData.karan?.details && (
          <SectionBlock title="Karan Details" data={panchangData.karan.details} />
        )}
      </div>
    </div>
  )}
  
  
        {/* Tabs */}
     <div className="mt-8 w-[95%] md:w-[90%]">
    <h5 className="text-center text-xl font-semibold text-black mb-4">
      <span className="text-red-500">"Get to know about:"</span> Best Muhurata
    </h5>
  
    <div className="flex items-center bg-purple-200 justify-center rounded-2xl py-4 px-2 gap-4">
      {panchArray.map((panch) => (
        <div
          key={panch.id}
          onClick={() => setPanchTab(panch.id)}
          className={`cursor-pointer flex flex-col w-100 items-center justify-center p-3 rounded-full  text-xs md:text-base transition-all ${
            panchTab === panch.id
              ? "bg-purple-500 text-white shadow-xl"
              : "text-black "
          }`}
        >
          <Image
            className={`tab-img-c transition-all duration-300 ${
              panchTab === panch.id ? "filter brightness-0 invert" : ""
            }`}
            src={panch.src}
            alt={panch.label}
            height={40}
            width={40}
          />
          <span>{panch.label}</span>
        </div>
      ))}
    </div>
  
    <div className="mt-3">
      {panchArray.find((p) => p.id === panchTab)?.component}
    </div>
  </div>
  
      </div>
    );
  };
  
  export default PanchangPage;
  