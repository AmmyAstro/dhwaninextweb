"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useGetAdvPanchangMutation } from "@/app/redux/services/astrologyAPI";
import { FaLocationDot } from "react-icons/fa6";
import { BiCurrentLocation } from "react-icons/bi";
import { FaSearch } from "react-icons/fa";
import CustomInput from "@/components/Custom/CustomInput";
import { SlCalender } from "react-icons/sl";

const DEFAULT_LOCATION = {
    name: "New Delhi, India",
    lat: 28.6139,
    lon: 77.2090,
};

const Panchangmain = () => {
    const [locationError, setLocationError] = useState(null);
    const [locationName, setLocationName] = useState(DEFAULT_LOCATION.name);
    const [locationCoords, setLocationCoords] = useState({
        lat: DEFAULT_LOCATION.lat,
        lon: DEFAULT_LOCATION.lon,
    });
    const [error, setError] = useState("");
    const [todayDate, setTodayDate] = useState("");
    const [searchText, setSearchText] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const [getAdvPanchang, { data: panchangData }] =
        useGetAdvPanchangMutation();
    const fetchPanchang = async (customDate, customCoords) => {
        const dateObj = customDate ? new Date(customDate) : new Date();

        const payload = {
            day: dateObj.getDate(),
            month: dateObj.getMonth() + 1,
            year: dateObj.getFullYear(),
            hour: dateObj.getHours(),
            min: dateObj.getMinutes(),
            lat: customCoords?.lat || locationCoords.lat,
            lon: customCoords?.lon || locationCoords.lon,
            tzone: 5.5,
        };

        await getAdvPanchang(payload).catch(console.error);
    };
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (pos) => {
                    const coords = {
                        lat: pos.coords.latitude,
                        lon: pos.coords.longitude,
                    };
                    setLocationCoords(coords);

                    // Reverse geocode for location name
                    const res = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.lat}&lon=${coords.lon}`
                    );
                    const data = await res.json();
                    if (data?.display_name) setLocationName(data.display_name);

                    fetchPanchang(null, coords);
                },
                () => {
                    // If denied → default New Delhi
                    fetchPanchang();
                }
            );
        } else {
            fetchPanchang();
        }
    }, []);

    // 🔹 Fetch location suggestions (Debounced)
    useEffect(() => {
        const delayDebounce = setTimeout(async () => {
            if (searchText.length > 1) {
                try {
                    const res = await fetch(
                        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchText)}`
                    );
                    const data = await res.json();
                    setSuggestions(data);
                    setShowSuggestions(true);
                } catch (err) {
                    console.error("Error fetching suggestions:", err);
                }
            } else {
                setSuggestions([]);
                setShowSuggestions(false);
            }
        }, 300);

        return () => clearTimeout(delayDebounce);
    }, [searchText]);

    const handleSuggestionClick = (item) => {
        setLocationName(item.display_name);
        setLocationCoords({
            lat: parseFloat(item.lat),
            lon: parseFloat(item.lon),
        });
        setSearchText(item.display_name);
        setShowSuggestions(false);
    };

    const handleSearch = async () => {
        const dateInput = document.querySelector(".user-date")?.value;
        if (!dateInput || !searchText) {
            alert("Please provide both date and location");
            return;
        }

        try {
            const geoRes = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchText)}`
            );
            const geoData = await geoRes.json();

            if (!geoData?.length) {
                alert("Invalid location");
                return;
            }

            const lat = parseFloat(geoData[0].lat);
            const lon = parseFloat(geoData[0].lon);
            const [year, month, day] = dateInput.split("-").map(Number);

            setLocationName(searchText);
            setLocationCoords({ lat, lon });

            const payload = {
                day,
                month,
                year,
                hour: 0,
                min: 0,
                lat,
                lon,
                tzone: 5.5,
            };

            getAdvPanchang(payload).catch(console.error);
        } catch (err) {
            console.error("Search error:", err);
        }
    };

    useEffect(() => {
        const today = new Date();
        const formatted = today.toLocaleDateString("en-IN", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
        setTodayDate(formatted);
    }, []);

    useEffect(() => {
        const requestUserLocation = async () => {
            if ("geolocation" in navigator) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const { latitude, longitude } = position.coords;
                        setLocationCoords({ lat: latitude, lon: longitude });
                    },
                    (error) => {
                        console.warn("Location access denied or failed:", error.message);
                        setLocationError(
                            "Location access denied. Please enable it to continue."
                        );
                    },
                    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
                );
            } else {
                setLocationError("Geolocation is not supported in this browser.");
            }
        };
        requestUserLocation();
    }, []);

    // 🔹 Fetch Panchang on location change
    useEffect(() => {
        const today = new Date();
        const hour = today.getHours();
        const min = today.getMinutes();

        const payload = {
            day: today.getDate(),
            month: today.getMonth() + 1,
            year: today.getFullYear(),
            hour,
            min,
            lat: locationCoords.lat,
            lon: locationCoords.lon,
            tzone: 5.5,
        };

        getAdvPanchang(payload).catch(console.error);
    }, [locationCoords]);

    return (
        <>
            {locationError && <p className="text-red-500 hidden">{locationError}</p>}

            <div className="kundli-page w-full md:max-w-7xl flex flex-col gap-5 items-center my-5">
                {/* 🔹 Top Section */}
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
                                <p>Panchang is the Hindu calender followed by Vedic astrology, which provides complete detailson each day's Tithis and auspicious and inauspicious timings.
                                    Today's panchang on anytime astro is based on Vijay Vishwa Panchang, which is the rarestof Panchang, used by Astrologers for hundreds of years. Through Daily Panchang,
                                    you can get all the information about the time, date, and day to determine the Muhurat for everything. Astrologers suggest people should follow the Day
                                    Panchang while doing new work for performing any auspicious event.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 🔹 Search Section */}
                <div className="md:w-[90%] w-[90%] p-6 bg-[#dfc7fd] shadow-lg self-center rounded-lg">
                    <div className="text-[#000] head-wrap flex flex-col gap-4 md:flex-row justify-between items-center w-full">
                        <div className="text-sm md:text-base flex flex-col gap-1 items-start font-semibold w-[60%]">
                            <span className="location flex items-center gap-2"> <FaLocationDot /> {locationName}</span>
                            <span className="tod-date flex items-center gap-2"> <SlCalender />    
                            <p className="tod-date">📅 {new Date().toLocaleDateString()}</p></span>
                        </div>

                        <div className="panchdate flex flex-col md:flex-row items-end gap-4 relative">
                            <div className="flex flex-col gap-1 items-center justify-center">
                                <h1 className="text-base font-semibold">
                                    Get Panchang Details for :
                                </h1>
                                <div className="flex md:flex-row gap-3 text-xs md:text-sm">
                                    <div className="bg-[#fff] px-2 py-1 rounded-full">
                                        <CustomInput type="date" className="user-date rounded-full p-1 border-none outline-none user-date" />
                                    </div>
                                    <div className="flex flex-col w-full relative">
                                        <div className="flex gap-1 items-center bg-[#fff] px-2 py-1 overflow-hidden rounded-full">
                                            <input
                                                type="text"
                                                value={searchText}
                                                onChange={(e) => setSearchText(e.target.value)}
                                                className="user-loc placeholder:text-sm border-none outline-none p-1 user-loc w-full  focus:ring-0 focus:outline-none"
                                                placeholder="Enter City Name.."
                                                onFocus={() => setShowSuggestions(true)}
                                            />
                                            <span className="bg-[#2f1254] rounded-lg p-1">
                                                <BiCurrentLocation className="text-[#fff]" />
                                            </span>
                                        </div>


                                        {showSuggestions && suggestions.length > 0 && (
                                            <ul className="absolute top-12 bg-white shadow-lg rounded-lg w-full max-h-48 overflow-y-auto z-50">
                                                {suggestions.map((item, idx) => (
                                                    <li
                                                        key={idx}
                                                        className="p-2 hover:bg-gray-200 cursor-pointer text-sm"
                                                        onClick={() => handleSuggestionClick(item)}
                                                    >
                                                        {item.display_name}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <button onClick={handleSearch}
                                className="md:p-3 md:rounded-full px-8 py-2 rounded-full bg-[#2f1254]">
                                <FaSearch className="text-[#fff]" />
                            </button>
                        </div>

                    </div>
                </div>
 <div className="panch-api grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {panchangData ? (
          Object.entries(panchangData).map(([key, value]) => (
            <div key={key} className="bg-white shadow p-4 rounded-lg">
              <h2 className="text-lg font-bold capitalize mb-2">
                {key.replace(/_/g, " ")}
              </h2>
              {typeof value === "object" ? (
                <ul className="list-disc pl-5 space-y-1">
                  {Object.entries(value).map(([subKey, subVal]) => (
                    <li key={subKey}>
                      <strong>{subKey.replace(/_/g, " ")}:</strong> {String(subVal)}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{String(value)}</p>
              )}
            </div>
          ))
        ) : (
          <p className="col-span-full text-center">Loading Panchang data...</p>
        )}
      </div>
            </div>
        </>
    );
};

export default Panchangmain;
