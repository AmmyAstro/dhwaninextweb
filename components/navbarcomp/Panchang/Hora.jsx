"use client";

import { useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";
import { useGetHoraChartMutation } from "@/app/redux/services/astrologyAPI";
import dayjs from "dayjs";
import { FaSun, FaMoon } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { SlCalender } from "react-icons/sl";
import { FaSearch } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

export default function HoraPage() {
    const [locationName, setLocationName] = useState("New Delhi");
    const [coords, setCoords] = useState({ lat: 28.6139, lon: 77.209 });
    const [date, setDate] = useState("");
    const [searchText, setSearchText] = useState("New Delhi");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [userTyped, setUserTyped] = useState(false);

    const [getHoraChart, { data: horaData, isLoading }] = useGetHoraChartMutation();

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

    const fetchHora = (params) => {
        getHoraChart(params);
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
        fetchHora(params);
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
        fetchHora(newParams);
    }, [coords, date]);

    useEffect(() => {
        const today = getToday();
        setDate(today);
        fetchHora(inputParams);

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    setCoords({ lat: latitude, lon: longitude });

                    if (!userTyped) {
                        setLocationName("");
                        setSearchText("");
                        fetchHora({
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

    // Find current running hora
    const getCurrentHoraIndex = (list) => {
        const now = dayjs();
        return list.findIndex((item) => {
            const start = dayjs(`${date} ${item.start_time}`, "YYYY-MM-DD HH:mm");
            const end = dayjs(`${date} ${item.end_time}`, "YYYY-MM-DD HH:mm");
            return now.isAfter(start) && now.isBefore(end);
        });
    };
    useEffect(() => {
        if (horaData?.hora) {
            // console.log("Hora Data: ", horaData.hora);
        }
    }, [horaData]);


    return (
        <div className="p-4 space-y-4 text-black">
            {/* <h2 className="text-xl font-bold">Hora Chart ({locationName})</h2> */}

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


            <div className="flex items-center gap-1 self-center place-self-center justify-center">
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

            {isLoading && <p className="text-purple-500">Loading Hora Chart...</p>}
         <div className="grid grid-cols-2 gap-5">
               {horaData?.hora?.day && (
                <div className="bg-yellow-50 p-3 rounded-lg shadow">
                    <div className="flex items-center gap-2 mb-2">
                        <FaSun className="text-yellow-500" />
                        <span className="font-semibold">Day Hora</span>
                    </div>
                    {horaData.hora.day.map((item, i) => {

                        const startTime = `${date} ${item.time.split(' ')[0]}`;
                        const endTime = `${date} ${item.time.split(' ')[2]}`;
                        const start = dayjs(startTime, "YYYY-MM-DD HH:mm");
                        const end = dayjs(endTime, "YYYY-MM-DD HH:mm");
                        const now = dayjs();
                        const isRunning = now.isAfter(start) && now.isBefore(end);

                        return (
                            <div
                                key={i}
                                className={`flex justify-between text-sm p-1 rounded ${isRunning ? "bg-green-200 font-bold" : ""}`}
                            >
                                <span>{item.hora}</span>
                                <span>
                                    {start.format("hh:mm A")} - {end.format("hh:mm A")}
                                    {isRunning && <span className="ml-2 text-green-700">Running</span>}
                                </span>
                            </div>
                        );
                    })}
                </div>
            )}

            {horaData?.hora?.night && (
                <div className="bg-gray-100 p-3 rounded-lg shadow">
                    <div className="flex items-center gap-2 mb-2">
                        <FaMoon className="text-gray-800" />
                        <span className="font-semibold">Night Hora</span>
                    </div>
                    {horaData.hora.night.map((item, i) => {

                        const startTime = `${date} ${item.time.split(' ')[0]}`;
                        const endTime = `${date} ${item.time.split(' ')[2]}`;
                        const start = dayjs(startTime, "YYYY-MM-DD HH:mm");
                        const end = dayjs(endTime, "YYYY-MM-DD HH:mm");
                        const now = dayjs();
                        const isRunning = now.isAfter(start) && now.isBefore(end);

                        return (
                            <div
                                key={i}
                                className={`flex justify-between text-sm p-1 rounded ${isRunning ? "bg-green-200 font-bold" : ""}`}
                            >
                                <span>{item.hora}</span>
                                <span>
                                    {start.format("hh:mm A")} - {end.format("hh:mm A")}
                                    {isRunning && <span className="ml-2 text-green-700">Running</span>}
                                </span>
                            </div>
                        );
                    })}
                </div>
            )}
         </div>


        </div>
    );
}
