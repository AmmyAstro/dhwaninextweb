"use client";
import React, { useState, useEffect, useMemo } from "react";
import { SlCalender } from "react-icons/sl";
import { FaLocationDot } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import Image from "next/image";
import Chaugadiya from "./Chaugadiya";
// import Abhijit from "./Abhijit";
import Hora from "./Hora";
// import Planetpanch from "./Planetpanch";
import { fetchAdvPanchang } from "../../../app/api/astroFetch";

const PanchangPage = () => {
    const [panchTab, setpanchTab] = useState("chaugadiya");
    const [date, setDate] = useState("");
    const [locationName, setLocationName] = useState("New Delhi");
    const [coords, setCoords] = useState({ lat: 28.6139, lon: 77.209 });
    const [searchText, setSearchText] = useState("New Delhi");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [userTyped, setUserTyped] = useState(false);


    

    const [inputParams, setInputParams] = useState({
        day: new Date().getDate(),
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        lat: coords.lat,
        lon: coords.lon,
        tzone: 5.5,
        hour: new Date().getHours(),
        min: new Date().getMinutes(),
    });

    const [panchangData, setPanchangData] = useState(null);
    const [loading, setLoading] = useState(false);

    const pancharray = [
        {
            id: "chaugadiya",
            label: "Chaugadiya Muhurata",
            src: "/ds-img/kundli.webp",
            component: <Chaugadiya inputParams={inputParams} />,
        },
        {
            id: "hora",
            label: "Hora Muhurata",
            src: "/ds-img/compass.png",
            component: <Hora />,
        },
    ];

    const getToday = () => new Date().toISOString().split("T")[0];


    useEffect(() => {
      try {
          const fetchData = async () => {
            const data = await fetchAdvPanchang(inputParams);
            console.log("responsedata", data);
        };
        fetchData();
        
      } catch (error) {
        console.error("Error in useEffect fetching Panchang data:", error?.message);
      }
    }, [inputParams]);

    const fetchPanchang = async (params) => {
     try {

       
           setLoading(true);
       
    

        console.log("kkkkkkkkkkkkkkk", JSON.stringify(data));
        setPanchangData(data);
        setLoading(false);
        
     } catch (error) {
        console.error("Error fetching Panchang data:", error?.message);
        setLoading(false);
     }
    };

    useEffect(() => {
        const currentDate = new Date(date || new Date());
        const newParams = {
            day: currentDate.getDate(),
            month: currentDate.getMonth() + 1,
            year: currentDate.getFullYear(),
            lat: coords.lat,
            lon: coords.lon,
            tzone: 5.5,
            hour: currentDate.getHours(),
            min: currentDate.getMinutes(),
        };
        setInputParams(newParams);
        fetchPanchang(newParams);
    }, [coords, date]);

    // debounce utility
    function debounce(fn, delay) {
        let timer;
        return function (...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        };
    }

    const fetchSuggestions = async (query) => {
        if (query.length < 2) {
            setSuggestions([]);
            return;
        }
        try {
            const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
                query
            )}&addressdetails=1&limit=5`;
            const res = await fetch(url);
            const json = await res.json();
            setSuggestions(json);
        } catch (error) {
            console.error("Error fetching location suggestions:", error);
            setSuggestions([]);
        }
    };

    const debouncedFetchSuggestions = useMemo(
        () => debounce(fetchSuggestions, 300),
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
        setSearchText(item.display_name);
        setCoords({ lat: parseFloat(item.lat), lon: parseFloat(item.lon) });
        setLocationName(item.display_name);
        setShowSuggestions(false);
        setUserTyped(true);
    };

    useEffect(() => {
        const today = getToday();
        setDate(today);
        fetchPanchang(inputParams);

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    setCoords({ lat: latitude, lon: longitude });

                    if (!userTyped) {
                        setLocationName("");
                        setSearchText("");
                        fetchPanchang({
                            ...inputParams,
                            lat: latitude,
                            lon: longitude,
                        });
                    }
                },
                () => { }
            );
        }
    }, [userTyped]);

    const handleSearch = (e) => {
        e.preventDefault();
        const newParams = {
            ...inputParams,
            lat: coords.lat,
            lon: coords.lon,
            day: new Date(date).getDate(),
            month: new Date(date).getMonth() + 1,
            year: new Date(date).getFullYear(),
        };
        fetchPanchang(newParams);
        setLocationName(searchText);
        setShowSuggestions(false);
    };

    const SectionBlock = ({ title, data }) => (
        <div className="text-black w-full shadow-lg border-gray-200 border rounded-lg px-5 py-2 bg-purple-50">
            <h2 className="font-semibold text-center text-lg text-black mb-2">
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

    return (
        <div className="kundli-page w-full md:max-w-7xl flex flex-col gap-5 items-center my-5">
            <div className="flex flex-col gap-5 items-center w-full sm:my-5">
                {/* Header Section */}
                <div className="kundloi-top head-wrap flex flex-col bg-linear-to-r from-pink-100 to-yellow-100 shadow-lg p-3 sm:p-5">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                        <Image
                            alt="ganesh ji image"
                            className="kundli-imgs hidden md:block w-70 h-40 rounded-lg"
                            loading="lazy"
                            width={100}
                            height={100}
                            src="/ds-img/ganeshji-img.jpg"
                        />
                        <div className="kundli-para flex flex-col text-[#000] text-sm md:text-sm gap-3">
                            <h5 className="text-base text-center md:text-xl font-semibold">
                                <span className="text-red-500">"Today's Panchang : </span>
                                (AAJ KA PANCHANG)"
                            </h5>
                            <p className="text-[13px]">
                                Panchang is the Hindu calendar followed by Vedic astrology,
                                providing details on Tithis, auspicious and inauspicious timings.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Date + Search */}
                <div className="md:w-[90%] w-[95%] md:p-8 p-4 sm:px-10 bg-purple-200 shadow-lg self-center rounded-2xl">
                    <div className="text-black head-wrap flex flex-col gap-4 md:flex-row justify-between items-center w-full">
                        <div className="text-sm md:text-base flex flex-row sm:flex-col gap-1 items-start font-semibold w-full justify-between sm:w-[60%]">
                            <span className="location text-base flex items-center gap-2">
                                <FaLocationDot /> {locationName}
                            </span>
                            <span className="tod-date text-base flex items-center gap-2">
                                <SlCalender /> {date}
                            </span>
                        </div>
                        <div className="panchdate flex flex-col md:flex-row items-end gap-4 relative">
                            <form onSubmit={handleSearch} className="flex flex-row sm:flex-col gap-4">
                                <input
                                    type="date"
                                    className="border-gray-200 p-1 px-3 text-sm flex-1 rounded-full"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    max={getToday()}
                                />
                                <div className="relative flex-1">
                                    <input
                                        type="text"
                                        className="border-gray-200 p-1 px-3 text-sm w-full rounded-full"
                                        value={searchText}
                                        onChange={handleInputChange}
                                        placeholder="Enter city name"
                                        onFocus={() => setShowSuggestions(true)}
                                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                    />
                                    {showSuggestions && suggestions.length > 0 && (
                                        <ul className="absolute z-50 bg-white border max-h-48 overflow-auto w-full rounded shadow-md mt-1">
                                            {suggestions.map((item) => (
                                                <li
                                                    key={item.place_id}
                                                    className="p-2 hover:bg-gray-200 cursor-pointer text-sm"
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
                                    className="bg-purple-400 cursor-pointer w-30 text-white px-4 py-2 rounded-full flex items-center justify-center gap-2"
                                >
                                    <FaSearch />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Panchang Results */}
                {loading && <p>Loading Panchang...</p>}
                {panchangData && (
                    <div className="rounded-2xl p-3 py-5 shadow-xl flex flex-col items-center md:w-[90%] w-[95%]">
                        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4 my-6 text-black">
                            {["sunrise", "sunset", "moonrise", "moonset"].map((key) => (
                                <div
                                    key={key}
                                    className="sm:p-4 p-1 bg-[#dfc7fd] rounded-full shadow text-center"
                                >
                                    <div className="sm:text-lg font-semibold capitalize mb-1">{key}</div>
                                    <div className="sm:text-lg font-bold text-purple-700">
                                        {panchangData[key] || "—"}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid sm:grid-cols-2 gap-6 md:w-[90%] w-[100%]">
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
            </div>

            {/* Tab Section */}
            <div className="side-sec mt-5 flex flex-col sm:p-5 sm:w-[90%] w-[95%]">
                <h5 className="text-center md:text-xl text-black text-lg font-semibold py-2">
                    <span className="text-red-500">"Get to know about: </span>Best Muhurata"
                </h5>
                <div className="flex flex-col gap-3">
                    <div className="md:grid md:grid-cols-2 grid grid-cols-2 bg-purple-200 shadow-lg rounded-2xl border border-purple-100 py-5 px-2 items-center gap-5">
                        {pancharray.map((panch) => (
                            <div
                                key={panch.id}
                                onClick={() => setpanchTab(panch.id)}
                                className={`cursor-pointer flex flex-col items-center justify-center lg:px-5 text-xs px-2 py-2 md:text-base lg:py-3 rounded-2xl sm:rounded-full ${panchTab === panch.id
                                        ? "bg-purple-400 text-white"
                                        : "text-black"
                                    }`}
                            >
                                <Image
                                    src={panch.src}
                                    alt="suggestions images"
                                    height={40}
                                    width={40}
                                    className="w-8 md:w-10 h-auto filter brightness-0 invert-1"
                                />
                                <span className="text-center">{panch.label}</span>
                            </div>
                        ))}
                    </div>

                    <div className="py-1">
                        {pancharray.find((panch) => panch.id === panchTab)?.component}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PanchangPage;
