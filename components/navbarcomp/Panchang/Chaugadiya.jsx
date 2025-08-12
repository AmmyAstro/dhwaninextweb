"use client";

import { FaSun, FaMoon, FaSearch } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { BiCurrentLocation } from "react-icons/bi";
import { useState, useEffect } from "react";
import { useDebounce } from "use-debounce";
import { useGetChaugadiyaMutation } from "@/app/redux/services/astrologyAPI";

const badMuhurtas = ["Chandrashtama", "Rahu Kaal"];
const netMuhurtas = ["Mrittika", "Vyatipaat"];
const ausMuhurtas = ["Abhijit", "Auspicious"];

export default function Chaugadiya({ inputParams }) {
    const [locationName, setLocationName] = useState("New Delhi");
    const [isLoading, setIsLoading] = useState(false);

    const [getChaugadiya, { data: chaugadiyaData, isLoading: chaugadiyaLoading }] = useGetChaugadiyaMutation();

    useEffect(() => {
        if (inputParams) {
            const { day, month, year, lat, lon, tzone, hour, min } = inputParams;

            setIsLoading(true);

            getChaugadiya({
                day,
                month,
                year,
                lat,
                lon,
                tzone,
                hour,
                min
            }).then(() => {
                setIsLoading(false);
            });
        }
    }, [inputParams]);

    return (
        <div className="basic-kundli-charts flex flex-col gap-2 md:col-span-4 items-center">
            <section className="basic-details text-[#000] main w-full flex flex-col gap-2 border border-purple-100 rounded-lg px-2 md:px-4 py-2">
                <div className="flex flex-col gap-2">
                    <h5 className="text-sm md:text-xl text-[#000] font-semibold text-center">
                        <span className="text-red-500">"CHOGHADIYA CHART : </span>
                        (AAJ KA CHOGHADIYA CHART)"
                    </h5>

                    <div className="flex flex-col md:flex-row gap-1 text-sm">
                        <span>
                            Chaughadiya Muhurat is a traditional Hindu system of dividing
                            day and night into eight equal time periods, each ruled by a
                            specific planetary energy. These periods are used to determine the
                            auspiciousness of starting new activities...
                        </span>
                    </div>


                    {isLoading || chaugadiyaLoading ? (
                        <div>Loading Chaugadiya...</div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-center gap-5">
                                <span>
                                    <FaSun className="text-yellow-400 text-2xl" />
                                </span>
                                <span className="font-semibold">Day Chaugadiya</span>
                            </div>

                            <div className="flex flex-col w-full gap-1">

                                {chaugadiyaData?.chaughadiya?.day?.map(({ time, muhurta }, i) => {
                                    const isBad = badMuhurtas.includes(muhurta);
                                    const isNet = netMuhurtas.includes(muhurta);
                                    const isAus = ausMuhurtas.includes(muhurta);

                                    let bgColor = "bg-green-200";
                                    if (isBad) {
                                        bgColor = "bg-red-300";
                                    } else if (isNet) {
                                        bgColor = "bg-violet-300";
                                    } else if (isAus) {
                                        bgColor = "bg-green-600";
                                    }

                                    return (
                                        <div key={`day-${i}`} className={`grid grid-cols-2 rounded-lg w-full ${bgColor}`}>
                                            <p className="rounded-l-lg px-5 py-1">{muhurta}</p>
                                            <p className="rounded-r-lg px-5 py-1">{time}</p>
                                        </div>
                                    );
                                })}
                            </div>


                            <div className="flex items-center justify-center gap-5 mt-4">
                                <span>
                                    <FaMoon className="text-yellow-400 text-2xl" />
                                </span>
                                <span className="font-semibold">Night Chaugadiya</span>
                            </div>

                            <div className="flex flex-col w-full gap-1">
                                {chaugadiyaData?.chaughadiya?.night?.map(({ time, muhurta }, i) => {
                                    const isBad = badMuhurtas.includes(muhurta);
                                    const isNet = netMuhurtas.includes(muhurta);
                                    const isAus = ausMuhurtas.includes(muhurta);

                                    let bgColor = "bg-green-200";
                                    if (isBad) {
                                        bgColor = "bg-red-300";
                                    } else if (isNet) {
                                        bgColor = "bg-violet-300";
                                    } else if (isAus) {
                                        bgColor = "bg-green-600";
                                    }

                                    return (
                                        <div key={`night-${i}`} className={`grid grid-cols-2 rounded-lg w-full ${bgColor}`}>
                                            <p className="rounded-l-lg px-5 py-1">{muhurta}</p>
                                            <p className="rounded-r-lg px-5 py-1">{time}</p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
