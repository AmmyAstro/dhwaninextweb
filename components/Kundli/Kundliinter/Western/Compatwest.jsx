"use client"; // Required for interactive UI in Next.js 13+
import CustomButton from "@/components/Custom/CustomButton";
import Formdcalc from "@/components/Homepagecomp/Formdcalc";
import Dinputdet from "@/components/Smcompo/Dinputdet";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";



const comparr = [
    {
        id: 0,
        name: "Friendship Report",
        src: "/ds-img/handshake.png",
        cont: "friendship paragraph",
    },
    {
        id: 1,
        name: "Destiny Report",
        src: "/ds-img/handshake.png",
        cont: "destiny paragraph",
    },
    {
        id: 2,
        name: "Love Compatibility ",
        src: "/ds-img/handshake.png",
        cont: "love compat paragraph",
    },
    {
        id: 3,
        name: "Couple Forecast",
        src: "/ds-img/handshake.png",
        cont: "couple forecast paragraph",
    },
    {
        id: 4,
        name: "Romantic Personality",
        src: "/ds-img/handshake.png",
        cont: "romantic personality paragraph",
    },
    {
        id: 5,
        name: "Zodiac Compatibility",
        src: "/ds-img/handshake.png",
        cont: "zodiac compatibility paragraph",
        signt: "Your Zodiac Sign",
        sign: "Aries",
        signp: "Your Partner's Zodiac Sign",
        signpt: "Venus",
        zcomp: "Zodiac Compatibility",
        zcompper: "80%",
    },

]

export default function Compatwest() {
    const [showInput, setShowInput] = useState(true);

    const [activeCompat, setCompat] = useState(0);
    const gotodcalc = () => {
        router.push(`/homepage/doubleform/doubleresult/${slug}`);
        setShowInput(false);
    };

    const handleNextToSummary = () => {
        setShowConsultPage(false);
        setShowAstroPage(false);
        setShowSumoutPage(true);
    };

    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">


            <div className="kundli-items-box-side flex flex-col md:grid grid-cols-4 md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts col-span-4 flex flex-col gap-2 items-center">
                    <section className="basic-details-main w-full">
                        {showInput && (
                            <div className="get-compat flex flex-col gap-5 ">
                                <Dinputdet onCustomClick={gotodcalc} />
                            </div>
                        )}

                        <div className="result-compat text-[#000] flex flex-col gap-5 mt-5">
                            <h5 className="text-xl text-center">Compatiblity Reports</h5>
                            <div className="comp-repo flex items-center justify-center flex-wrap gap-5">
                                {comparr.map((comp, index) => (
                                    <div key={index} onClick={() => setCompat(comp.id)}
                                        className={`bg-purple-300 flex items-center text-[#000] border rounded-lg md:w-60 w-40 justify-center gap-2 px-5 p-1 cursor-pointer ${activeCompat === comp.id
                                            ? "border border-violet-200 shadow-lg" : "border border-purple-300"}`}   >

                                        <Image
                                            src={comp.src}
                                            width={30}
                                            height={30}
                                            alt="compatibility report"
                                            className="w-6 h-6 md:w-8 md:h-8"
                                        />
                                        <span className="text-xs md:text-sm">{comp.name}</span>

                                    </div>

                                ))}

                            </div>

                            <div className="comp-rep-det">
                                <div className="compat-det border border-purple-300 rounded-lg p-3 flex flex-col gap-4">
                                    {comparr[activeCompat].id === 5 && (
                                        <div className="text-sm flex flex-col gap-2">
                                            <span className="flex text-xs md:text-sm" ><span>{comparr[activeCompat].signt} : </span> <span>{comparr[activeCompat].sign}</span></span>
                                            <span className="flex text-xs md:text-sm"><span>{comparr[activeCompat].signp} : </span> <span>{comparr[activeCompat].signpt}</span></span>
                                            <span className="flex text-xs md:text-sm"><span>{comparr[activeCompat].zcomp} : </span> <span>{comparr[activeCompat].zcompper}</span></span>
                                        </div>
                                    )}
                                    <p className="text-xs md:text-sm" >{comparr[activeCompat].cont}</p>


                                </div>
                            </div>


                        </div>

                    </section>
                </div>

            </div>

        </section>
    );
}
