"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useGetAdvPanchangMutation } from "@/app/redux/services/astrologyAPI";
import { FaLocationDot } from "react-icons/fa6";
import { BiCurrentLocation } from "react-icons/bi";
import { FaSearch } from "react-icons/fa";
import CustomInput from "@/components/Custom/CustomInput";

const DEFAULT_LOCATION = {
    name: "New Delhi, India",
    lat: 28.6139,
    lon: 77.2090,
};



const handleSearch = async () => {
    const dateInput = document.querySelector(".user-date")?.value;
    const locInput = document.querySelector(".user-loc")?.value;

    if (!dateInput || !locInput) {
        alert("Please provide both date and location");
        return;
    }

    const geoRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locInput)}`);
    const geoData = await geoRes.json();

    if (!geoData?.length) {
        alert("Invalid location");
        return;
    }

    const lat = parseFloat(geoData[0].lat);
    const lon = parseFloat(geoData[0].lon);
    const [year, month, day] = dateInput.split("-").map(Number);

    setLocationName(locInput);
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

    const [getAdvPanchang, { data: panchangData, isLoading, isError }] =
        useGetAdvPanchangMutation();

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
                    async (position) => {
                        const { latitude, longitude } = position.coords;
                        setLocationCoords({ lat: latitude, lon: longitude });

                    },
                    (error) => {
                        console.warn("Location access denied or failed:", error.message);

                        setLocationError("Location access denied. Please enable it to continue.");
                    },
                    {
                        enableHighAccuracy: true,
                        timeout: 10000,
                        maximumAge: 0,
                    }
                );
            } else {
                console.warn("Geolocation not supported");
                setLocationError("Geolocation is not supported in this browser.");
            }
        };

        const fallbackToDefault = (errMsg = "Permission denied") => {
            setError(errMsg);
            setLocationCoords({
                lat: DEFAULT_LOCATION.lat,
                lon: DEFAULT_LOCATION.lon,
            });
            setLocationName(DEFAULT_LOCATION.name);
        };

        const checkPermissionAndRequest = async () => {
            try {
                const status = await navigator.permissions.query({ name: "geolocation" });

                if (status.state === "granted" || status.state === "prompt") {
                    requestUserLocation();
                } else if (status.state === "denied") {
                    requestUserLocation();
                }

                status.onchange = () => {
                    if (status.state === "granted" || status.state === "prompt") {
                        requestUserLocation();
                    } else {
                        fallbackToDefault("Permission denied");
                    }
                };
            } catch (err) {
                requestUserLocation();
            }
        };

        checkPermissionAndRequest();
    }, []);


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

                <div className="kundli-section flex flex-col gap-5 w-full">
                    <div className="md:w-[80%] w-[90%] p-6 bg-[#dfc7fd] shadow-lg self-center rounded-lg">
                        <div className="text-[#000] head-wrap flex flex-col gap-2 md:flex-row justify-between items-center">
                            <span className="text-sm md:text-base flex md:flex-row gap-1 items-center font-semibold">
                                <span className="flex items-center">
                                    <FaLocationDot />
                                    <span className="location">{locationName}</span>
                                </span>
                                <span className="tod-date">, {todayDate}</span>
                            </span>

                            <div className="panchdate flex flex-col md:flex-row items-end gap-4">
                                <div className="flex flex-col gap-1 items-center justify-center">
                                    <h1 className="text-base font-semibold">
                                        Get Panchang Details for :
                                    </h1>
                                    <div className="flex md:flex-row gap-3 text-xs md:text-sm">
                                        <div className="bg-[#fff] px-2 py-1 rounded-full">
                                            <CustomInput type="date" className="rounded-full border-none outline-none user-date" />
                                        </div>
                                        <div className="flex gap-1 items-center bg-[#fff] px-2 py-1 rounded-full">
                                            <CustomInput type="text" className="border-none outline-none user-loc" placeholder="Enter City Name.." />
                                            <span className="bg-[#2f1254] rounded-lg p-1">
                                                <BiCurrentLocation className="text-[#fff]" />
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={handleSearch} className="md:p-3 md:rounded-full px-8 py-2 rounded-full bg-[#2f1254]">
                                    <FaSearch className="text-[#fff]" />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-black pt-6">
                        {[
                            { label: "Tithi", value: panchangData?.tithi?.details?.tithi_name },
                            { label: "Nakshatra", value: panchangData?.nakshatra?.details?.nak_name },
                            { label: "Yog", value: panchangData?.yog?.details?.yog_name },
                            { label: "Karan", value: panchangData?.karan?.details?.karan_name },
                            { label: "Vaar", value: panchangData?.vaara?.vaara_name },
                            { label: "Sunrise", value: panchangData?.sunrise },
                            { label: "Sunset", value: panchangData?.sunset },
                            { label: "Moonrise", value: panchangData?.moonrise },
                            { label: "Moonset", value: panchangData?.moonset },
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white shadow-lg rounded-xl p-4 text-center">
                                <h3 className="text-lg font-semibold mb-2">{item.label}</h3>
                                <p>{item.value || "N/A"}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Panchangmain; 
