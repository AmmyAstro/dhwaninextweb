"use client";

import { FaSearch } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { FaLocationDot } from "react-icons/fa6";
import { useState, useEffect, useMemo } from "react";
import { useGetAdvPanchangMutation } from "@/app/redux/services/astrologyAPI";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import dayjs from "dayjs";
import Image from "next/image";

function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

export default function AbhijitMuhurta({ panchangData, isLoading }) {
    const [locationName, setLocationName] = useState("New Delhi");
    const [coords, setCoords] = useState({ lat: 28.6139, lon: 77.209 });
    const [date, setDate] = useState("");
    const [searchText, setSearchText] = useState("New Delhi");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [userTyped, setUserTyped] = useState(false);

    const [getAdvPanchang, { data: advPanchangData, isLoading: advIsLoading }] =
        useGetAdvPanchangMutation();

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

    const getToday = () => new Date().toISOString().split("T")[0];

    const fetchPanchang = (params) => {
        getAdvPanchang(params);
    };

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
            // console.error("Error fetching location suggestions:", error);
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

    const handleSearch = (e) => {
        e.preventDefault();
        const currentDate = new Date(date);
        const params = {
            day: currentDate.getDate(),
            month: currentDate.getMonth() + 1,
            year: currentDate.getFullYear(),
            lat: coords.lat,
            lon: coords.lon,
            tzone: 5.5,
            hour: currentDate.getHours(),
            min: currentDate.getMinutes(),
        };
        setInputParams(params);
        fetchPanchang(params);
        setLocationName(searchText);
    };

    useEffect(() => {
        if (!date) return;
        const currentDate = new Date(date);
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

    // Date navigation
    const changeDate = (offset) => {
        const current = new Date(date);
        current.setDate(current.getDate() + offset);
        setDate(current.toISOString().split("T")[0]);
    };

    const setToday = () => {
        setDate(getToday());
    };


    const getStatus = () => {
        if (!advPanchangData?.abhijit_muhurta) return "";
        const selectedDate = dayjs(date, "YYYY-MM-DD");
        const start = dayjs(`${date} ${advPanchangData.abhijit_muhurta.start}`, "YYYY-MM-DD hh:mm A");
        const end = dayjs(`${date} ${advPanchangData.abhijit_muhurta.end}`, "YYYY-MM-DD hh:mm A");

        const now = dayjs();

        if (now.isBefore(start)) return "Pending";
        if (now.isAfter(end)) return "Over";
        if (now.isAfter(start) && now.isBefore(end)) return "Running";
        return "";
    };

    return (
        <div className="w-full md:max-w-7xl flex flex-col rounded-2xl shadow-lg p-4 gap-5 items-center my-10 text-black">
            <div className="flex flex-col gap-4 bg-gradient-to-r from-pink-100 to-yellow-100 shadow-2xl rounded-2xl p-5">
                <h5 className="text-sm md:text-xl text-[#000] font-semibold text-center">
                    <span className="text-red-500">"Abhijit Muhurata : </span>
                    (AAJ KA ABHIJIT Muhurata)"
                </h5>

                <div className="flex flex-col md:flex-row gap-1 text-sm">
                    <span>
                        Abhijit Muhurata is one of the most auspicious time periods in Vedic astrology, considered highly favorable for starting new ventures or performing important tasks.
                        It occurs daily, approximately 24 minutes before and after solar noon (the midpoint between sunrise and sunset).
                        Unlike other Muhuratas, Abhijit Muhurata is free from most doshas and is ideal for success.
                        It is especially useful when no other specific Muhurata is available.
                    </span>
                </div>
            </div>


            <div className="md:w-[90%] astrology-remedies-section h-[10rem]  rounded-2xl flex  items-center justify-between relative w-full mx-auto py-0 sm:py-10 px-3 md:px-6">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div
                        className="w-full h-full  bg-cover bg-center rounded-2xl opacity-95"
                        style={{ backgroundImage: "url('/ds-img/cho.jpg')" }}
                    ></div>
                </div>
                <div className="flex flex-col justify-between relative items-start text-sm gap-3 font-semibold">
                    <span className="flex items-center gap-2 bg-[#fff] rounded-full px-6 py-2">
                        <FaLocationDot /> {locationName}
                    </span>
                    <span className="flex items-center gap-2 bg-[#fff] rounded-full px-6 py-2">
                        <SlCalender /> {new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                    </span>

                </div>
                <div className="flex flex-col gap-2 relative z-500 items-center justify-center">
                    <h1 className="text-base font-semibold text-white">
                        Get Abhijit Muhurata Details for :
                    </h1>
                    <form
                        onSubmit={handleSearch}
                        className="flex flex-col sm:flex-row gap-4 "
                    >
                        <input
                            type="date"
                            className="border-gray-200 p-2  bg-[#fff]px-3 text-sm flex-1 rounded-full"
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
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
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
                            aria-label="Get Panchang">
                            <FaSearch />
                        </button>
                    </form>
                </div>
            </div>


            <div className="rounded-full  flex items-center bg-green-300 justify-between py-6 shadow-lg px-20 mt-4 w-full md:w-[90%]">
                <div className="flex  items-center gap-2">
                    <div className="flex items-center gap-2">
                        <Image src={"/ds-img/candles.png"} width={40} height={40} alt="abhijit image" className="" />
                        <h3 className="font-semibold "> Abhijit Muhurata Today :</h3>
                    </div>
                    <div>
                        {advIsLoading ? (
                            <p>Loading Abhijit Muhurta...</p>
                        ) : (
                            advPanchangData?.abhijit_muhurta && (
                                <div className="bg-yellow-300  flex flex-col rounded-2xl px-6 py-2 gap-0 text-center w-full ">
                                    <span className="font-bold text-black">{getStatus()}</span>

                                    <div className="flex gap-1">
                                        <p className="text-purple-600">
                                            <span className="font-bold">{advPanchangData.abhijit_muhurta.start}</span>
                                        </p>
                                        <p className="">to</p>
                                        <p className="text-purple-600">
                                            <span className="font-bold">{advPanchangData.abhijit_muhurta.end}</span>
                                        </p>
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-1">
                    <div
                        onClick={() => changeDate(-1)}
                        className="flex items-center gap-1 rounded-l-2xl bg-yellow-300 px-5 py-2 cursor-pointer"
                    >
                        <IoIosArrowBack />
                        <h6 className=" font-semibold text-xs md:text-sm">Previous</h6>
                    </div>

                    <div
                        onClick={setToday}
                        className="flex items-center gap-1 rounded-lg bg-yellow-300 px-5 py-2 cursor-pointer"
                    >
                        <h6 className=" font-semibold text-xs md:text-sm">Current</h6>
                    </div>

                    <div
                        onClick={() => changeDate(1)}
                        className="flex items-center gap-1 rounded-r-2xl bg-yellow-300 px-5 py-2 cursor-pointer"
                    >
                        <h6 className=" font-semibold text-xs md:text-sm">Next Day</h6>
                        <IoIosArrowForward />
                    </div>
                </div>

            </div>


            <div className="flex flex-col items-center justify-center gap-5 md:w-[60%] w-[100%] rounded-lg bg-yellow-200 px-10 py-3 ">
                {advIsLoading ? (
                    <p>Loading Abhijit Muhurta...</p>
                ) : (
                    advPanchangData?.abhijit_muhurta && (
                        <div className="flex flex-col items-center justify-center gap-1 md:w-[60%] w-[100%] rounded-lg bg-yellow-200 px-10 py-3 ">
                            <h5 className="text-red-500 text-lg font-semibold">Aaj ka Abhijit Muhurata</h5>
                            <Image src={"/ds-img/d2.png"} width={100} height={100} alt="abhijit image" />
                            <div className="flex flex-col gap-0 items-center justify-center">
                          
                                <div className="flex gap-1">
                                    <p className="text-red-500">
                                        <span className="font-bold text-lg">
                                            {new Date(`1970-01-01T${advPanchangData.abhijit_muhurta.start}`).toLocaleTimeString("en-US", { hour: "numeric", minute: "numeric", hour12: true })}
                                        </span>
                                    </p>
                                    <p>to</p>
                                    <p className="text-red-500">
                                        <span className="font-bold text-lg">
                                            {new Date(`1970-01-01T${advPanchangData.abhijit_muhurta.end}`).toLocaleTimeString("en-US", { hour: "numeric", minute: "numeric", hour12: true })}
                                        </span>
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-lg">Duration :</span>
                                    <div className="text-red-500 text-base font-bold">
                                        {(() => {
                                            const start = new Date(`1970-01-01T${advPanchangData.abhijit_muhurta.start}`);
                                            const end = new Date(`1970-01-01T${advPanchangData.abhijit_muhurta.end}`);
                                            const diffMs = end - start;
                                            const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
                                            const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
                                            return `${diffHours} hr ${diffMinutes} min`;
                                        })()}
                                    </div>
                                </div>
                            </div>

                            <span className="text-red-500 flex gap-2 items-center font-bold">
                                <SlCalender />
                                {new Date(date).toLocaleDateString("en-GB", {
                                    weekday: "long", day: "numeric", month: "long", year: "numeric"
                                })}
                            </span>
                        </div>
                    )
                )}

            </div>
            <span className="flex items-start text-red-400 text-xs md:w-[60%] w-[100%]"><span className="font-semibold">Note:</span> <span> All timings are shown in 12-hour format according to the local time of New Delhi, India, with Daylight Saving Time (DST) adjustments, if applicable. Timings that occur after midnight are marked with the next day’s date. In Panchang, each day begins and ends at sunrise.</span></span>



            <div className="flex flex-col gap-2 w-[90%] p-5 border border-gray-200 bg-purple-200 rounded-2xl">
                <h2 className="text-lg font-semibold text-center">About the Abhijit Muhurata</h2>
                <div className="text-base ">
                    <b>Abhijit Muhurata </b> is auspicious time during midday which approximately lasts for 48 minutes. Abhijit Muhurata is capable of destroying innumerable Doshas and it is considered one of the best Muhuratas to start all sort of auspicious works. Abhijit Muhurata is a powerful election and can be chosen for day-to-day life activities without going into intricacies of finding a suitable Muhurata for the day.<br />
                    Abhijit Muhurata is the 8th Muhurata out of 15 Muhuratas which prevail between the sunrise and the sunset. The time interval between the sunrise and the sunset is divided into 15 equal parts and the middle portion of fifteen parts is known as Abhijit Muhurata. <br />
                    If the sunrise occurs at 6 a.m. and the sunset occurs at 6 p.m. for a particular location then Abhijit Muhurata would start exactly 24 minutes before midday and would end after 24 minutes of midday. In other words Abhijit Muhurata for such a location would be between 11:40 a.m. to 12:20 p.m. of the day. Due to seasonal change of sunrise and sunset timings, the exact time and duration of Abhijit Muhurata is not fixed. <br />
                    It is believed that Lord Shiva killed demon Tripurasur during Abhijit Muhurata. Further, Abhijit Muhurata has blessing of Lord Vishnu who destroys innumerable Doshas with His Sudarshan Chakra during the currency of this Muhurata. <br />
                    Abhijit Muhurata is also known as Abhijin Muhurata, Chaturtha Lagna, Kutub Muhurata, and Swami Tithiyansha Muhurata. Muhurata is also spelled as Muhurta and muhurtham. The counter part of Abhijit Muhurata is Nishita Kaal which prevails during midnight. <br />
                    It should be noted that Abhijit Muhurata is not suitable on Wednesday as it forms a malefic Muhurta on this weekday. Abhijit Muhurata is also not suitable for Manglik activities like marriage and Upanayana ceremonies.
                </div>

            </div>

            
        </div>
    );
}
