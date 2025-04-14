"use client"; // Required for interactive UI in Next.js 13+
import { BiCurrentLocation } from "react-icons/bi";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Image from "next/image";


export default function Abhijit() {
    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">
            <div className="kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts  flex flex-col gap-2 md:col-span-4 items-center">
                    <section className="basic-details text-[#000] main w-full flex flex-col gap-2 border border-purple-100 rounded-lg px-4 py-2">
                        <div className="flex flex-col gap-5">
                            <h5 className="text-sm md:text-xl text-[#000] font-semibold text-center">
                                <span className="text-red-500">"Abhijit Muhurata : </span>
                                (AAJ KA ABHIJIT MUHURATA)"
                            </h5>

                            <div className="flex flex-col md:flex-row gap-1 text-sm">
                                <span>
                                    Abhijit Muhurata is one of the most auspicious time periods in Vedic astrology, considered highly favorable for starting new ventures or performing important tasks.
                                    It occurs daily, approximately 24 minutes before and after solar noon (the midpoint between sunrise and sunset).
                                    Unlike other muhurats, Abhijit Muhurata is free from most doshas and is ideal for success.
                                    It is especially useful when no other specific muhurat is available.
                                </span>
                            </div>

                            <div className="flex flex-col items-center gap-5  justify-center">
                                <div className="w-[100%] md:w-[80%]  md:p-6 px-2 py-2 bg-[#dfc7fd] shadow-lg self-center place-self-center rounded-lg">
                                    <div className="text-[#000] flex justify-between items-center flex-col md:flex-row gap-4">
                                        <div className="panchdate flex items-center gap-10">
                                            <div className="bg-[#fff] px-2 py-1 rounded-md text-xs md:text-sm">
                                                <input type="date" className="form-control" />
                                            </div>
                                            <div className=" flex gap-1 items-center bg-[#fff] px-2 py-1 rounded-lg justify-between">
                                                <input type="text" className="form-control border-none outline-none w-[50%]" />
                                                <span className=" bg-[#2f1254]  rounded-lg p-1"><BiCurrentLocation className="text-[#fff] " /></span>
                                            </div>
                                        </div>
                                        <div className="flex items-center text-[14px] md:text-sm ">
                                            <div className="flex items-center gap-1 rounded-l-lg bg-yellow-300 px-3 py-1"><IoIosArrowBack /><h6>Previous</h6></div>
                                            <div className="flex items-center gap-1  bg-yellow-300 px-3 py-1"><h6>Today</h6></div>
                                            <div className="flex items-center gap-1 rounded-r-lg bg-yellow-300 px-3 py-1"><h6>Next Day</h6><IoIosArrowForward /></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center justify-center gap-5 md:w-[60%] w-[100%] rounded-lg bg-yellow-200 px-10 py-3">
                                    <h5 className="text-red-400 font-semibold">Ajj ka Abhijit Muhurata</h5>
                                    <Image src={"/ds-img/d2.png"} width={100} height={100} alt="abhijit image" />
                                    <div className="flex flex-col items-center justify-center">
                                        <h3 className="text-red-400 font-semibold">11:58 AM to 12:39 PM</h3>
                                        <h4 className="text-red-400 font-semibold">Wednesday 2, June, 2024</h4>
                                        <h5 className="text-red-400 font-semibold">Duration 00 Hours 41 Mins</h5>

                                    </div>

                                </div>
                                <span className="flex items-start text-red-400 text-xs md:w-[60%] w-[100%]"><span className="font-semibold">Note:</span> <span> All timings are represented in 12 hours notation of local time of New Delhi, India with DST adjustment(if applicable).
                                    Hours which are past midnight are suffixed with next day date. In Panchang day starts and ends with Sunrise.</span></span>
                            </div>


                        </div>
                    </section>
                </div>
            </div>
        </section>
    );
}
