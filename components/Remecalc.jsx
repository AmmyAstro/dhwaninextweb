"use client";

import Image from "next/image";
import Link from "next/link";

const remedbox = [
  { id: 1, ulname: "Gemstones", src: "/ds-img/diamond.png", link: "/homepage/formpage", slug: "gemfol" },
  { id: 2, ulname: "Puja & Anusthan", src: "/ds-img/onpooja.webp", link: "/homepage/formpage", slug: "pujafol" },
  { id: 3, ulname: "Rudraksha", src: "/ds-img/cultural-celebration.png", link: "/homepage/formpage", slug: "rudrafol" },
  { id: 4, ulname: "Lal Kitab", src: "/ds-img/booklal.png", link: "/homepage/formpage", slug: "lalkitab" },
  { id: 5, ulname: "Krishnamurti Paddhati", src: "/ds-img/scroll.png", link: "/homepage/formpage", slug: "kp" },
  { id: 6, ulname: "Chinese Astrology", src: "/ds-img/china.png", link: "/homepage/formpage", slug: "chinese" },

];
const remdosha = [
  { id: 1, ulname: "Sadhesati", src: "/ds-img/saturn.png", link: "/homepage/formpage", slug: "sadesati" },
  { id: 2, ulname: "Kalsharp", src: "/ds-img/king.png", link: "/homepage/formpage", slug: "kalsharp" },
  { id: 3, ulname: "Manglik Dosha", src: "/ds-img/heterosexual.png", link: "/homepage/formpage", slug: "manglik" },
  { id: 4, ulname: "Pitra Dosha", src: "/ds-img/pitradosha.png", link: "/homepage/formpage", slug: "pitra" },
];
const calbox = [
  { id: 1, ulname: " Friendship Calculator", src: "/ds-img/ology.webp", link: "/homepage/doubleform", slug: "friend" },
  { id: 2, ulname: "Personal DD/MM/YY", src: "/ds-img/calend.webp", link: "/homepage/singleform", slug: "personalnum" },
  { id: 3, ulname: " Numerology Calculator", src: "/ds-img/number-blocks.webp", link: "/homepage/singleform", slug: "numero" },
  { id: 4, ulname: "Moon Sign Calculator", src: "/ds-img/moonsign.webp", link: "/homepage/singleform", slug: "moonsign" },
  { id: 5, ulname: "Nakshatra Calculator", src: "/ds-img/astrology.webp", link: "/homepage/singleform", slug: "nakshatra" },
  { id: 6, ulname: "Love Calculator", src: "/ds-img/wedding-cost.webp", link: "/homepage/doubleform", slug: "lovecal" },
  { id: 7, ulname: " Kundali Milan", src: "/ds-img/not-compatible.png", link: "/homepage/doubleform", slug: "kundlical" },
  { id: 8, ulname: "Zodiac Compatibility ", src: "/ds-img/astrologylove.png", link: "/homepage/singleform", slug: "zodiaccal" },
  { id: 9, ulname: "Moon Biorhythm ", src: "/ds-img/esoteric.png", link: "/homepage/singleform", slug: "moonbio" },
];
export default function Remecalc() {

  return (
    <div className="astrology-remedies-section flex flex-col items-center justify-center relative w-full mx-auto py-0 sm:py-10 px-3 md:px-6">
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-full h-full bg-cover bg-center opacity-100"
          style={{ backgroundImage: "url('/ds-img/bgreme.webp')" }}
        ></div>
      </div>
      <div className="remedies-and-query flex flex-col sm:flex-column lg:flex-row items-start justify-between sm:gap-5 lg:gap-15">
        <div className="heading-astro-remed relative flex flex-col">
          <h1 className="relative text-[#2f1254] text-md sm:text-xl lg:text-2xl py-1 sm:py-2 lg:py-4 text-center font-semibold">
            • Astrology Remedies & <strong>Reports</strong> •
          </h1>

          <div className="flex  items-center gap-2 justify-start">
            <div className="relative py-3 grid  items-center justify-center grid-cols-3 sm:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6 z-10">
              {remedbox.map((rembx) => (
                <Link href={{
                  pathname: rembx.link,
                  query: { slug: rembx.slug },
                }}
                  key={rembx.id}
                  className="remedies-card-top bg-gradient-to-r from-orange-100 to-yellow-200 rounded-xl  h-26   shadow-lg p-3 text-center flex flex-col items-center justify-center gap-2"
                >
                  <h3 className="sm:text-sm text-xs text-[#000] ">
                    {rembx.ulname}
                  </h3>
                  <Image className="w-9 sm:w-10 lg:w-11" src={rembx.src} width={50} height={50} alt="service image" />
                </Link>
              ))}
            </div>
          </div>


          <div className="flex flex-col  items-center gap-0 justify-start">
            <div className="boxname h-[1.5rem] w-[40%] bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 rounded-full flex items-center justify-center">
              <h4 className="text-white  transform origin-center text-base font-bold capitalize">
                DOSHA
              </h4>
            </div>
            <div className="relative py-2 grid w-full grid-cols-3 sm:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6 z-10">
              {remdosha.map((remd) => (
                <Link href={{
                  pathname: remd.link,
                  query: { slug: remd.slug },
                }}
                  key={remd.id}
                  className="remedies-card-top bg-gradient-to-r from-orange-100 to-yellow-200 rounded-xl  h-26   shadow-lg p-3 text-center flex flex-col items-center justify-center gap-2"
                >
                  <h3 className="sm:text-sm text-xs text-[#000] ">
                    {remd.ulname}
                  </h3>
                  <Image className="w-9 sm:w-10 lg:w-11" src={remd.src} width={50} height={50} alt="service image" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="astro-free-calculator  flex flex-col items-center justify-self-center">
          <h1 className="relative text-[#2f1254] text-md sm:text-xl lg:text-2xl py-1 sm:py-2 lg:py-4  text-center font-semibold">
            • Free <strong>Calculators & Compatibility</strong> •
          </h1>
          <div className="relative py-3 grid max-w-7xl items-center justify-center grid-cols-3 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6 z-10">
            {calbox.map((calcu, index) => (


              <Link href={{
                pathname: calcu.link,
                query: { slug: calcu.slug },
              }}
                key={index} className="calculator-card-top  h-26  bg-gradient-to-r from-orange-100 to-yellow-200 rounded-xl shadow-lg p-3 text-center flex flex-col items-center justify-center">
                <h3 className="md:text-sm text-xs   text-[#000] ">
                  {calcu.ulname}
                </h3>
                <Image
                  className="w-9 sm:w-10 lg:w-11"
                  src={calcu.src}
                  alt="free calculator image"
                  height={15}
                  width={15}
                  loading="lazy" unoptimized />
              </Link>
            ))}

          </div>

        </div>
      </div>
    </div>
  );
}
