
"use client";
import React, { useRef, useEffect } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import useScrollZoom from "@/app/Hooks/scrollZoom";
import { useZodiac } from "@/components/navbarcomp/Horoscope/Zodyester/Context/ZodiacContext";
import Freereport from "@/components/Smcompo/Freereport";
import Zodhoro from "@/components/navbarcomp/Horoscope/Zodhoro/Zodhoro";
const HoroscopeClient = ({ horoscopezod }) => {
  const { setVedicZodiac } = useZodiac();
  const zodhoroRef = useRef(null);
  const zodiacRef = useRef(null);
  const ZodiacServer = dynamic(() => import("../../../app/zodiac/ZodiacServer"), { ssr: true });

  useScrollZoom(".head-wrap");

  const handleZodiacClick = (vedicName) => {
    setVedicZodiac(vedicName);
    setTimeout(() => zodhoroRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  useEffect(() => {
    if (window.location.hash === "#zodiac") {
      setTimeout(() => zodiacRef.current?.scrollIntoView({ behavior: "smooth" }), 300);
    }
  }, []);

  return (
    <section className="horo-sec-main py-5 flex items-center justify-center">
      <div className="horoscope-main md:w-[90%] w-[95%] flex flex-col gap-5">
        {/* SEO visible text section */}
        <div className="text-[#000] md:p-5 head-wrap bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-2xl p-5">
          <h1 className="text-[#2f1254] text-xl sm:text-2xl text-center font-semibold">
            About Horoscope
          </h1>
          <p className="text-[#000] text-sm text-center">
            Horoscopes help you discover your strengths and challenges through the lens of Vedic Astrology.
            Get daily, weekly, and yearly insights based on your Moon Sign.
          </p>
        </div>

        {/* Zodiac grid */}
        <section className="horo-icons-zod relative w-full mx-auto py-5 px-4 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/ds-img/mnew.jpg')" }} />
          <div className="relative flex flex-col justify-center">
            <h2 className="text-white text-base sm:text-2xl pb-4 text-center font-semibold">
              Know Yourself Through Your Sign
            </h2>
            <div className="zodiac-cards-box grid grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-2 sm:gap-5">
              {horoscopezod.map((horoim, index) => (
                <div
                  key={index}
                  onClick={() => handleZodiacClick(horoim.name)}
                  className="head-wrap cursor-pointer flex flex-col items-center bg-[#2a2626c6] rounded-2xl shadow-lg p-2 lg:p-5"
                >
                  <Image src={horoim.img} alt={`${horoim.name} Zodiac`} width={100} height={100} />
                  <div className="mt-1 flex flex-col items-center">
                    <p className="text-xs md:text-sm">{horoim.name}</p>
                    <p className="md:text-xs text-[10px]">{horoim.indate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div id="zodiac" ref={zodiacRef}>
          <ZodiacServer />
        </div>
           <div ref={zodhoroRef}>
                    <Zodhoro />
                </div>

        <div ref={zodhoroRef}>
          <Freereport />
        </div>
      </div>
    </section>
  );
};

export default HoroscopeClient;
