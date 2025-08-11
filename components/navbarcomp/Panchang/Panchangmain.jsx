"use client";
import React, { useState, useEffect, useMemo } from "react";
import { useGetAdvPanchangMutation } from "@/app/redux/services/astrologyAPI";
// import { FaLocationDot, FaSearch } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import CustomInput from "@/components/Custom/CustomInput";
import { FaLocationDot } from "react-icons/fa6";
import { FaSearch, FaSun } from "react-icons/fa";
import Image from "next/image";
import { kbd } from "@heroui/theme";

const PanchangPage = ({ data }) => {
    const [date, setDate] = useState("");
    const [locationName, setLocationName] = useState("New Delhi");
    const [coords, setCoords] = useState({ lat: 28.6139, lon: 77.209 }); 
    const [searchText, setSearchText] = useState("New Delhi");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const [getPanchang, { data: panchangData, isLoading }] =
        useGetAdvPanchangMutation();

    const getToday = () => new Date().toISOString().split("T")[0];

    const fetchPanchang = (lat, lon, locName, dateStr) => {
        getPanchang({
            day: new Date(dateStr).getDate(),
            month: new Date(dateStr).getMonth() + 1,
            year: new Date(dateStr).getFullYear(),
            hour: 0,
            min: 0,
            lat,
            lon,
            tzone: 5.5, 
        });
        setLocationName(locName);
    };

   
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
        debouncedFetchSuggestions(val);
    };

    const handleSuggestionClick = (item) => {
        setSearchText(item.display_name);
        setCoords({ lat: parseFloat(item.lat), lon: parseFloat(item.lon) });
        setLocationName(item.display_name);
        setShowSuggestions(false);
    };

    useEffect(() => {
        const today = getToday();
        setDate(today);
        fetchPanchang(coords.lat, coords.lon, locationName, today);

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    setCoords({ lat: latitude, lon: longitude });

                    if (!userTyped) {
                        setLocationName("");
                        setSearchText("");
                        fetchPanchang(latitude, longitude, "Your Location", today);
                    }
                },
                () => {
                    
                }  
            );
        }
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchPanchang(coords.lat, coords.lon, searchText, date);
        setLocationName(searchText);
        setShowSuggestions(false);
    }; 
    const SectionBlock = ({ title, data }) => (
        <div className="text-black w-full shadow-lg  border-gray-200 border rounded-lg p-3 bg-purple-50">
            <h2 className="font-bold text-center text-lg text-black mb-3">{title}</h2>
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
                            {typeof value === "boolean"
                                ? value
                                    ? "Yes"
                                    : "No"
                                : value || "—"}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="kundli-page w-full md:max-w-7xl flex flex-col gap-5 items-center my-5">
            <div className="kundloi-top head-wrap flex flex-col bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-lg p-5">
                <div className="kundli-img-txt flex flex-col items-start">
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
                            <h5 className="text-sm text-center md:text-xl font-semibold">
                                <span className="text-red-500">"Today's Panchang : </span>
                                (AAJ KA PANCHANG)"
                            </h5>
                            <p>
                                Panchang is the Hindu calender followed by Vedic astrology,
                                which provides complete detailson each day's Tithis and
                                auspicious and inauspicious timings. Today's panchang on anytime
                                astro is based on Vijay Vishwa Panchang, which is the rarestof
                                Panchang, used by Astrologers for hundreds of years. Through
                                Daily Panchang, you can get all the information about the time,
                                date, and day to determine the Muhurat for everything.
                                Astrologers suggest people should follow the Day Panchang while
                                doing new work for performing any auspicious event.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="md:w-[90%] w-[90%] p-6 bg-[#dfc7fd] shadow-lg self-center rounded-lg">
                <div className="text-[#000] head-wrap flex flex-col gap-4 md:flex-row justify-between items-center w-full">
                    <div className="text-sm md:text-base flex flex-col gap-1 items-start font-semibold w-[60%]">
                        <span className="location flex items-center gap-2">
                            {" "}
                            <FaLocationDot /> {locationName}
                        </span>
                        <span className="tod-date flex items-center gap-2">
                            {" "}
                            <SlCalender />
                            <p className="tod-date"> {date}</p>
                        </span>
                    </div>
                    <div className="panchdate flex flex-col md:flex-row items-end gap-4 relative">
                        <div className="flex flex-col gap-1 items-center justify-center">
                            <h1 className="text-base font-semibold">
                                Get Panchang Details for :
                            </h1>
                            <form
                                onSubmit={handleSearch}
                                className="flex flex-col sm:flex-row gap-4 "
                            >
                                <input
                                    type="date"
                                    className="border-gray-200 p-2 px-3 text-sm flex-1 rounded-full"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    max={getToday()}
                                    aria-label="Select date"
                                />

                                <div className="relative flex-1">
                                    <input
                                        type="text"
                                        className="border-gray-200 p-2 px-3 text-sm w-full rounded-full"
                                        value={searchText}
                                        onChange={handleInputChange}
                                        placeholder="Enter city name"
                                        onFocus={() => setShowSuggestions(true)}
                                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200) } 
                                        aria-autocomplete="list"
                                        aria-haspopup="true"
                                        aria-expanded={showSuggestions}
                                        aria-controls="location-suggestions"
                                    />
                                    {showSuggestions && suggestions.length > 0 && (
                                        <ul
                                            id="location-suggestions"
                                            className="absolute z-50 bg-white border max-h-48 overflow-auto w-full rounded shadow-md mt-1"
                                            role="listbox"
                                        >
                                            {suggestions.map((item) => (
                                                <li
                                                    key={item.place_id}
                                                    className="p-2 hover:bg-gray-200 cursor-pointer text-sm"
                                                    onClick={() => handleSuggestionClick(item)}
                                                    role="option"
                                                    tabIndex={-1}
                                                >
                                                    {item.display_name}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    className="bg-purple-400 cursor-pointer text-white px-4 py-2 rounded-full flex items-center justify-center gap-2"
                                    aria-label="Get Panchang"
                                >
                                    <FaSearch />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

         
            {isLoading && <p>Loading Panchang...</p>}

            {panchangData && (
                <>
                    <div className="md:w-[90%] w-[90%] grid grid-cols-2 sm:grid-cols-4 gap-4 my-6 text-black">
                        {["sunrise", "sunset", "moonrise", "moonset"].map((key) => (
                            <div key={key} className="p-4 bg-purple-200 rounded text-center">
                                <div className="text-lg font-semibold capitalize mb-1">
                                    {key}
                                </div>
                                <div className="text-lg font-bold text-purple-700">
                                    {panchangData[key] || "—"}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-2 gap-6 md:w-[90%] w-[90%]">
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
                        {panchangData.hindu_maah && (
                            <SectionBlock title="Hindu Maah" data={panchangData.hindu_maah} />
                        )}
                        {panchangData.nak_shool && (
                            <SectionBlock title="Nak Shool" data={panchangData.nak_shool} />
                        )}
                        {panchangData.abhijit_muhurta && (
                            <SectionBlock title="Abhijit Muhurta" data={panchangData.abhijit_muhurta} />
                        )}
                        {panchangData.rahukaal && (
                            <SectionBlock title="Rahukaal" data={panchangData.rahukaal} />
                        )}
                        {panchangData.guliKaal && (
                            <SectionBlock title="Guli Kaal" data={panchangData.guliKaal} />
                        )}
                        {panchangData.yamghant_kaal && (
                            <SectionBlock title="Yamghant Kaal" data={panchangData.yamghant_kaal} />
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default PanchangPage;
