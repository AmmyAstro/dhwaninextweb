"use client";

import { FaSun, FaMoon, FaSearch } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { FaLocationDot } from "react-icons/fa6";
import { useState, useEffect, useMemo } from "react";
import { useGetChaugadiyaMutation } from "@/app/redux/services/astrologyAPI";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Image from "next/image";
import AbhijitMuhurta from "./Abhijit";
function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

export default function Chaugadiya() {
    const [locationName, setLocationName] = useState("New Delhi");
    const [coords, setCoords] = useState({ lat: 28.6139, lon: 77.209 });
    const [date, setDate] = useState("");
    const [searchText, setSearchText] = useState("New Delhi");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [userTyped, setUserTyped] = useState(false);

    const [getChaugadiya, { data: chaugadiyaData, isLoading }] = useGetChaugadiyaMutation();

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

    const fetchChaugadiya = (params) => {
        getChaugadiya(params);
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
        fetchChaugadiya(params);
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
        fetchChaugadiya(newParams);
    }, [coords, date]);

    useEffect(() => {
        const today = getToday();
        setDate(today);
        fetchChaugadiya(inputParams);

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    setCoords({ lat: latitude, lon: longitude });

                    if (!userTyped) {
                        setLocationName("");
                        setSearchText("");
                        fetchChaugadiya({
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

    function getCurrentChaughadiya() {
        const now = new Date();
        const pad = (num) => num.toString().padStart(2, "0");
        const currentTime = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(
            now.getSeconds()
        )}`;

        const allPeriods = [
            ...(chaugadiyaData?.chaughadiya?.day || []),
            ...(chaugadiyaData?.chaughadiya?.night || []),
        ];

        const to24Hour = (t) => t.replace(/\s/g, "").split(":").map(Number);
        const toSeconds = ([h, m, s]) => h * 3600 + m * 60 + s;
        const currentSeconds = toSeconds(to24Hour(currentTime));

        for (const { time, muhurta } of allPeriods) {
            const [startStr, endStr] = time.split(" - ");
            const start = toSeconds(to24Hour(startStr));
            const end = toSeconds(to24Hour(endStr));

            if (start < end) {
                if (currentSeconds >= start && currentSeconds < end) return muhurta;
            } else {
                if (currentSeconds >= start || currentSeconds < end) return muhurta;
            }
        }
        return "No muhurta found";
    }
    // Function to change the date by given offset in days
    const changeDate = (offset) => {
        const current = new Date(date);
        current.setDate(current.getDate() + offset);
        setDate(current.toISOString().split("T")[0]); // updates state in yyyy-mm-dd format
    };

    // Function to set today's date
    const setToday = () => {
        const today = getToday();
        setDate(today);
    };
    return (
        <div className="kundli-page w-full md:max-w-7xl flex flex-col gap-5 items-center my-5 text-black">
            <div className="flex flex-col gap-4  bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-lg p-5">
                <h5 className="text-sm md:text-xl text-[#000] font-semibold text-center">
                    <span className="text-red-500">"CHOGHADIYA CHART : </span>
                    (AAJ KA CHOGHADIYA CHART)"
                </h5>

                <div className="flex flex-col md:flex-row gap-1 text-sm">
                    <span>
                        Chaughadiya Muhurat is a traditional Hindu system of
                        dividing day and night into eight equal time periods, each
                        ruled by a specific planetary energy. These periods are used
                        to determine the auspiciousness of starting new activities.
                        There are seven types of Chaughadiya—Amrit, Shubh, and Labh
                        are considered auspicious, while Kaal, Rog, and Udveg are
                        inauspicious. It is commonly used in daily panchang to plan
                        journeys, business deals, and religious activities.
                    </span>
                </div>
            </div>
            
            <div className="md:w-[90%] astrology-remedies-section h-[10rem]  rounded-lg flex  items-center justify-between relative w-full mx-auto py-0 sm:py-10 px-3 md:px-6">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div
                        className="w-full h-full  bg-cover bg-center rounded-lg opacity-95"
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
                <div className="flex flex-col gap-2 relative z-50 items-center justify-center">
                    <h1 className="text-base font-semibold text-white">
                        Get Panchang Details for :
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
                            aria-label="Get Panchang"
                        >
                            <FaSearch />
                        </button>
                    </form>
                </div>
            </div>

            <div className="rounded-full  flex items-center bg-purple-200 justify-between py-6 shadow-lg px-6 mt-4 w-full md:w-[90%]">
                <div className="flex items-center gap-2">
                    <h3 className="font-semibold ">Current Chaughadiya:</h3>
                    <p>{getCurrentChaughadiya()}</p>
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

            {isLoading ? (
                <p>Loading Chaugadiya...</p>
            ) : (
                <div className="flex flex-col items-center justify-center gap-5 md:w-[90%] border border-gray-200 shadow-lg p-4 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full md:w-[90%] mt-0">
                        <div>
                            <h4 className="font-semibold flex items-center justify-center gap-2  my-3">
                                <FaSun className="text-yellow-400" /> Day Chaughadiya
                            </h4>
                            {chaugadiyaData?.chaughadiya?.day?.map(({ time, muhurta }, i) => {
                                let bg = "bg-green-300";
                                if (["Kaal", "Udveg", "Rog"].includes(muhurta)) bg = "bg-red-400";
                                if (muhurta === "Char") bg = "bg-violet-400";
                                if (muhurta === "Amrit") bg = "bg-green-500";
                                return (
                                    <div key={i} className={`grid grid-cols-2 ${bg} rounded-xl my-2`}>
                                        <p className="px-3 py-2 text-center">{muhurta}</p>
                                        <p className="px-3 py-2 text-center">{time}</p>
                                    </div>
                                );
                            })}
                        </div>

                        <div>
                            <h4 className="font-semibold flex items-center justify-center gap-2 my-3">
                                <FaMoon className="text-blue-400" /> Night Chaughadiya
                            </h4>
                            {chaugadiyaData?.chaughadiya?.night?.map(({ time, muhurta }, i) => {
                                let bg = "bg-green-300";
                                if (["Kaal", "Udveg", "Rog"].includes(muhurta)) bg = "bg-red-400";
                                if (muhurta === "Char") bg = "bg-violet-400";
                                if (muhurta === "Amrit") bg = "bg-green-500";
                                return (
                                    <div key={i} className={`grid grid-cols-2 ${bg} rounded-xl my-2`}>
                                        <p className="px-3 py-2 text-center">{muhurta}</p>
                                        <p className="px-3 py-2 text-center">{time}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-5 flex-col md:w-[90%]">
                        <div className="flex-items-center text-red-400 text-sm">
                            <span className="font-semibold">Note :</span>
                            <span>
                                All timings are represented in 12 hours notation of local
                                time of New Delhi, India with DST adjustment(if
                                applicable). Hours which are past midnight are suffixed
                                with next day date. In Panchang day starts and ends with
                                Sunrise.
                            </span>
                        </div>
                        <div className="text-xs md:text-sm flex items-center justify-center md:gap-5 gap-2">
                            <div className="flex gap-2 items-center">
                                <span className="h-5 w-5 rounded-full bg-green-500"></span>
                                <span className="h-5 w-5 rounded-full bg-green-400"></span>
                                <span>Auspicious </span>
                            </div>
                            <div className="flex gap-2 items-center">
                                <span className="h-5 w-5 rounded-full bg-red-400"></span>
                                <span >Inauspicious </span>
                            </div>
                            <div className="flex gap-2 items-center">
                                <span className="h-5 w-5 rounded-full bg-violet-400"></span>
                                <span>Neutral </span>
                            </div>

                        </div>
                    </div>
                </div>
            )}

            <AbhijitMuhurta />


            <div className="flex flex-col gap-4 w-full border border-gray-200 p-5 rounded-lg text-center my-5 shadow-lg">
                <h2 className="text-lg font-semibold">Other links related to Panchang :</h2>
                <div className="grid grid-cols-4 justify-center gap-10">
                    <div className="hello border border-gray-100 shadow-lg items-center rounded-lg flex flex-col gap-2 p-4 bg-yellow-100">
                        <h3 className="text-lg font-bold text-orange-700 border-b border-gray-200">Chaugadiya Chart</h3>
                        <Image src={"/ds-img/d2.png"} width={100} height={100} alt="abhijit image" />
                        <span className="text-sm">The day Choghadiya and night Choghadiya are given here. Shubha Choghadiya is used for checking auspicious time to start new work. Each Choghadiya Muhurta is of approximately 4 Ghati, hence it is called Choghadiya.</span>
                    </div>
                    <div className="hello border border-gray-100 shadow-lg items-center  rounded-lg flex flex-col gap-2 p-4 bg-yellow-100">
                        <h3 className="text-lg font-bold text-orange-700 border-b border-gray-200">Abhijit Muhurata</h3>
                        <Image src={"/ds-img/candles.png"} width={100} height={100} alt="abhijit image" className="" />
                        <span className="text-sm" >The day Choghadiya and night Choghadiya are given here. Shubha Choghadiya is used for checking auspicious time to start new work. Each Choghadiya Muhurta is of approximately 4 Ghati, hence it is called Choghadiya.</span>
                    </div>
                    <div className="hello border border-gray-100 shadow-lg items-center  rounded-lg flex flex-col gap-2 p-4 bg-yellow-100">
                        <h3 className="text-lg font-bold text-orange-700 border-b border-gray-200">Panchang</h3>
                        <Image src={"/ds-img/candles.png"} width={100} height={100} alt="abhijit image" className="" />
                        <span className="text-sm" >The day Choghadiya and night Choghadiya are given here. Shubha Choghadiya is used for checking auspicious time to start new work. Each Choghadiya Muhurta is of approximately 4 Ghati, hence it is called Choghadiya.</span>
                    </div>
                    <div className="hello border border-gray-100 shadow-lg items-center rounded-lg flex flex-col gap-2 p-4 bg-yellow-100">
                        <h3 className="text-lg font-bold text-orange-700 border-b border-gray-200">Chaugadiya Chart</h3>
                        <Image src={"/ds-img/d2.png"} width={100} height={100} alt="abhijit image" />
                        <span className="text-sm">The day Choghadiya and night Choghadiya are given here. Shubha Choghadiya is used for checking auspicious time to start new work. Each Choghadiya Muhurta is of approximately 4 Ghati, hence it is called Choghadiya.</span>
                    </div>
                </div>
            </div>

        </div>
    );
}
