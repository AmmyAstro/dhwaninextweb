"use client";
import React from "react";
import Image from "next/image";
import Zodiac from "./Zodiac/Zodiac";
import Zodhoro from "./Zodhoro/Zodhoro";
import useScrollZoom from "@/app/Hooks/scrollZoom";
import { useZodiac } from "@/components/navbarcomp/Horoscope/Zodyester/Context/ZodiacContext";
import Freereport from "@/components/Smcompo/Freereport";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
const horoscopezod = [
    { name: "Mesha", img: "/ds-img/ARIESn.webp", indate: "Mar 21 - Apr 19" },
    { name: "Varishabha", img: "/ds-img/Taurusn.webp", indate: "Apr 20 - May 20" },
    { name: "Mithuna", img: "/ds-img/GEMINIn.webp", indate: "May 21 - Jun 20" },
    { name: "Karka", img: "/ds-img/cancern.webp", indate: "Jun 21 - Jul 22" },
    { name: "Simha", img: "/ds-img/LEO.webp", indate: "Jul 23 - Aug 22" },
    { name: "Kanya", img: "/ds-img/virgon.webp", indate: "Aug 23 - Sep 22" },
    { name: "Tula", img: "/ds-img/LIBRAn.webp", indate: "Sep 23 - Oct 22" },
    { name: "Varischika", img: "/ds-img/Scorpio.webp", indate: "Oct 23 - Nov 21" },
    { name: "Dhanu", img: "/ds-img/SAGITTARIUSn.webp", indate: "Nov 22 - Dec 21" },
    { name: "Makara", img: "/ds-img/CAPRICORNn.webp", indate: "Dec 22 - Jan 19" },
    { name: "Kumbha", img: "/ds-img/Aquariusn.webp", indate: "Jan 20 - Feb 18" },
    { name: "Meena", img: "/ds-img/PISCESn.webp", indate: "Feb 19 - Mar 20" },
];

// const starzod = [
//     { name: "Aries", img: "/ds-img/sn1.png", },
//     { name: "Taurus", img: "/ds-img/st1.png", },
//     { name: "Gemini", img: "/ds-img/sn3.png", },
//     { name: "Cancer", img: "/ds-img/sn4.png", },
//     { name: "Leo", img: "/ds-img/sn5.png", },
//     { name: "Virgo", img: "/ds-img/sn6.png", },
//     { name: "Libra", img: "/ds-img/sn7.png", },
//     { name: "Scorpio", img: "/ds-img/sn8.png", },
//     { name: "Sagittarius", img: "/ds-img/sn9.png", },
//     { name: "Capricorn", img: "/ds-img/sn10.png", },
//     { name: "Aquarius", img: "/ds-img/sn11.png", },
//     { name: "Pisces", img: "/ds-img/sn12.png", },
// ];

export default function Horoscope() {
    const { setVedicZodiac } = useZodiac();
    const zodhoroRef = React.useRef(null);
        const zodiacRef = React.useRef(null);

    useScrollZoom(".head-wrap")
    const handleZodiacClick = (vedicName) => {
        setVedicZodiac(vedicName);
        setTimeout(() => {
            if (zodhoroRef.current) {
                zodhoroRef.current.scrollIntoView({ behavior: "smooth" });
            }
        }, 100);
    };

    useEffect(() => {
        if (window.location.hash === "#zodiac" && zodiacRef.current) {
            setTimeout(() => {
                zodiacRef.current.scrollIntoView({ behavior: "smooth" });
            }, 300);
        }
    }, []);

    return (
        <section className="horo-sec-main py-5 flex items-center justify-center">
            <div className="horoscope-main md:w-[90%] w-[95%] justify-self-center flex flex-col gap-5">
                <div className="text-[#000] md:p-5 head-wrap bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-2xl p-5">
                    <h5 className="text-[#2f1254] text-xl sm:text-2xl text-center font-semibold">• About <strong>Horoscope</strong> •</h5>
                    <p className="horo-p-mob text-[#000] text-sm">
                        Horoscopes can assist you in overcoming obstacles, identifying
                        possibilities, and taking risks. Our expert astrologers'
                        horoscopes provide you with a comprehensive understanding of Vedic
                        Astrology and how it influences your life in all of its facets. It
                        also offers predictions on a daily, weekly, monthly, and annual
                        basis. We deliver horoscopes according to Vedic Astrology, which
                        is based on the Moon Sign. Find out what the stars have in store
                        for you by getting your free horoscope. To read forecasts and much
                        more, choose your zodiac sign below.
                    </p>
                </div>

                <section className="horo-icons-zod relative w-full mx-auto py-5 sm:py-5 px-4 rounded-2xl overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-3/3 h-full bg-cover bg- bg-before bg-center"
                            style={{ backgroundImage: "url('/ds-img/mnew.jpg')" }}
                        ></div>
                    </div>

                    <div className="relative service-horocope flex flex-col justify-center">
                        <div className="problem-icons-card flex flex-col  justify-center">
                            <h1 className="text-[#fff] text-base sm:text-2xl pb-4 text-center font-semibold">
                                • Know Yourself Through Your Sign •
                            </h1>
                            <div className="zodiac-cards-box grid grid-cols-3 md:grid-cols-4 xl:grid-cols-6 lg:gap-10 gap-2 sm:gap-5">
                                {horoscopezod.map((horoim, index) => (
                                    <div key={index} onClick={() => handleZodiacClick(horoim.name)} className="head-wrap zod-card-bx cursor-pointer flex flex-col items-center justify-center bg-[#2a2626c6] rounded-2xl shadow-lg p-2 px-2 lg:p-5 lg:px-6">
                                        <div className="zodiac-card-img flex items-center justify-center">
                                            <Image className="img-ch-h md:w-25 w-20 md:h-25 h-20" src={horoim.img} alt="Aries" height={100} width={100} />
                                        </div>
                                        <div className="zod-det mt-1 flex flex-col justify-center items-center">
                                            <p className="zod-h-nm text-xs md:text-sm">{horoim.name}</p>
                                            <p className="zod-h-dt md:text-xs text-[10px]">{horoim.indate}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <div id="zodiac" ref={zodiacRef}>
                    <Zodiac />
                </div>


                <div ref={zodhoroRef}>
                    <Zodhoro />
                </div>

                {/* <div className="cho-more-zod justify-self-center  bg-[#2b1a52e1] p-3 rounded-xl">
                    <div className="cho-head head-wrap">
                        <h4 className="text-center font-semibold text-[#fff] text-xl">Choose Your Zodiac Sign</h4>
                        <h5 className="text-center text-[#fff] text-sm md:text-base">
                            The starry vault of heaven is in truth the open book of cosmic
                            projection.
                        </h5>
                    </div>
                    <div className="grid lg:grid-cols-6 grid-cols-3 gap-10 sm:gap-20  p-2 py-3 sm:p-8">
                        {starzod.map((strz, index) => (

                            <div key={index} className="head-wrap dwn-sign flex flex-col items-center gap-3">
                                <Image className="sign-img-new w-15 h-15" src={strz.img} alt="sign images" width={100} height={100} />
                                <span className="text-xs md:text-sm">{strz.name}</span>
                            </div>
                        ))}
                    </div>
                </div> */}
                <Freereport />

            </div>
        </section>
    );
}
