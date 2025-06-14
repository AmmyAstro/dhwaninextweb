"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { FaStarHalfAlt, FaLanguage } from "react-icons/fa";
import CustomButton from "../Custom/CustomButton";
import FilterBar from "../Smcompo/Filter";

export default function AstroCCard({ mode = "chat" }) {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const goToProfile = () => {
    router.push(`/homepage/${mode}Astro/astroprofile`);
  };

  const goToRequest = () => {
    router.push(`/homepage/${mode}Astro/${mode === "call" ? "ccallrequest" : "ccrequest"}`);
  };

  const buttonLabel = mode === "call" ? "Call" : "Chat";

  const astroData = mode === "call" ? callAstroData : chatAstroData;

  return (
    <section className="relative p-2 sm:p-5 flex w-full flex-col items-center">


      <section className="chatastro-cards-main items-center flex-wrap gap-3 sm:gap-5 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 justify-around w-full lg:w-[95%]">
        {astroData.map((astro, index) => (
          <div key={index} className="cursor-pointer overflow-hidden">
            <div className="relative h-80 md:h-51  w-full p-1 sm:p-1 rounded-lg overflow-hidden shadow-lg bg-cover bg-center back-astro-image">
              <div className="relative h-[100%] p-2 overflow-hidden flex rounded-lg justify-center items-center text-white 	bg-gradient-to-r from-purple-100 via-indigo-100 to-purple-100">

                <div className="celeb-tag absolute -rotate-45 top-2 left-[-35px] z-111">
                  <span className="bg-[#ffd70a] p-1 text-[9px] text-[#000] w-30 inline-block text-center  px-8">    {astro.celeb}</span>
                </div>

                <div className="astro-image-price-box flex flex-col md:flex-row items-center justify-between gap-2 md:gap-3">

                  <div className="astro-image-name flex flex-col place-self-center items-center justify-between gap-1 sm:gap-2">

                    <Image
                      src={astro.src}
                      className="w-22 h-22 sm:w-22 sm:h-22 rounded-full border-4 border-yellow-400 shadow-md object-cover"
                      width={50}
                      height={50}
                      loading="lazy"
                      alt={astro.alt}
                      onClick={goToProfile}
                    />

                    <div className="hidden md:flex space-x-4 justify-around w-[80%]">
                      <CustomButton variant="green" onClick={goToRequest}>

                        <h5 className="text-[#fff] ">{buttonLabel}</h5>
                      </CustomButton>
                    </div>
                  </div>
                  <div className="astrologer-price-skill p-1 bg-gradient-to-r from-violet-200 to-purple-200   rounded-lg flex flex-col items-center justify-center">
                    <div className="astro-name-exp flex flex-col items-center gap-1">

                      <h2 onClick={goToProfile} className=" sm:mt-1 text-sm text-black  sm:text-base font-bold">
                        {astro.ulname}
                      </h2>


                      <p className="text-xs text-black font-semibold whitespace-wrap break-all overflow-hidden ">
                        {astro.skill}
                      </p>

                      <div className="flex items-center gap-2">
                        <FaLanguage className="text-black text-xl" />
                        <p className="text-xs font-semibold text-black">{astro.lang}</p>
                      </div>



                      <div className="lang-bar flex items-center gap-2">
                        <FaLanguage className="text-[#000] text-xl" />
                        <p className="text-xs text-black font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
                          {astro.lang}
                        </p>
                      </div>

                      <span className="flex flex-wrap justify-center items-center gap-1">
                        <p className="text-[10px] text-yellow-300 bg-[#00000880] rounded-lg py-1 px-2 w-fit">
                          Exp: {astro.expas}  Yrs
                        </p>
                        <p className="text-[10px] bg-[#00000880] rounded-lg py-1 px-2 w-fit flex items-center gap-2">
                          {astro.reve}
                          <FaStarHalfAlt className="text-yellow-300 text-xs" />
                        </p>
                        <span className="text-[10px] text-yellow-300 flex gap-1 bg-[#00000880] p-1 rounded-lg">
                          {astro.ordr} <h6>Orders</h6>
                        </span>
                      </span>
                    </div>




                    <div className="astrologer-price-box flex items-center justify-center w-full pb-2">
                      <span className="mt-2 text-[10px] text-black font-bold sm:text-xs  flex gap-3 items-center justify-center">
                        {buttonLabel}: ₹{" "}
                        {mode === "call" ? astro.prcl : astro.prct}/min
                      </span>
                      <span className="line-through text-sm text-red-500">
                        ₹ {mode === "call" ? astro.prclf : astro.prctf}/min
                      </span>
                    </div>


                    <div className=" md:hidden flex space-x-4 justify-around w-[80%]">
                      <CustomButton variant="green" onClick={goToRequest}>
                        <h5 className="text-white">{buttonLabel}</h5>
                      </CustomButton>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </section>
  );
}

const callAstroData = [
  {
    id: 1,
    src: "/ds-img/sachin.svg",
    alt: "Astro Image",
    ulname: "Astro Sachin ",
    expas: 5,
    reve: 4.85,
    ordr: 6600,
    skill: "Vedic, Tarot, Neumrology",
    lang: "Hindi, English",
    prcl: 20,
    prclf: 30,
    celeb: "Celebrity",
  },
  {
    id: 2,
    src: "/ds-img/parth.svg",
    alt: "Chat",
    ulname: " Parth",
    expas: 10,
    reve: 4.5,
    ordr: 2000,
    skill: "Vedic,  Neumrology",
    lang: "Hindi, Malyalam, Sindi",
    prcl: 12,
    prclf: 30,
    celeb: "Best Vedic",
  },
  {
    id: 3,
    src: "/ds-img/anvi.svg",
    alt: "Match",
    ulname: "Tarot Anvi",
    expas: 2,
    reve: 3.85,
    ordr: 600,
    skill: "Vedic, Tarot ",
    lang: "Kannada",
    prcl: 2,
    prclf: 30,
    celeb: "Top Rating",
  },
  {
    id: 4,
    src: "/ds-img/anshika.svg",
    alt: "Live",
    ulname: "Astro Anvi",
    expas: 8,
    reve: 4.25,
    ordr: 5600,
    skill: "Vedic ",
    lang: "Hindi, Marathi",
    prcl: 10,
    prclf: 30,
    celeb: "Special",
  },
  {
    id: 5,
    src: "/ds-img/shefali.svg",
    alt: "Store",
    ulname: "Tarot Shefali ",
    expas: 7,
    reve: 4.95,
    ordr: 6100,
    skill: "Palmistry, Tarot, Neumrology",
    lang: "Punjabi, English",
    prcl: 15,
    prclf: 30,
    celeb: "Top Choice",
  },
];

const chatAstroData = [
  {
    id: 1,
    src: "/ds-img/sachin.svg",
    alt: "Astro Image",
    ulname: "Astro Sachin ",
    expas: 5,
    reve: 4.85,
    ordr: 6600,
    skill: "Vedic, Tarot, Neumrology",
    lang: "Hindi, English",
    prct: 10,
    prctf: 15,
    celeb: "Celebrity",
  },
  {
    id: 2,
    src: "/ds-img/parth.svg",
    alt: "Chat",
    ulname: " Parth",
    expas: 10,
    reve: 4.5,
    ordr: 2000,
    skill: "Vedic,  Neumrology",
    lang: "Hindi, Malyalam, Sindi",
    prct: 18,
    prctf: 38,
    celeb: "Best Vedic",
  },
  {
    id: 3,
    src: "/ds-img/anvi.svg",
    alt: "Match",
    ulname: "Tarot Anvi",
    expas: 2,
    reve: 3.85,
    ordr: 600,
    skill: "Vedic, Tarot ",
    lang: "Kannada",
    prct: 24,
    prctf: 30,
    celeb: "Top Rating",
  },
  {
    id: 4,
    src: "/ds-img/anshika.svg",
    alt: "Live",
    ulname: "Astro Anvi",
    expas: 8,
    reve: 4.25,
    ordr: 5600,
    skill: "Vedic ",
    lang: "Hindi, Marathi",
    prct: 20,
    prctf: 12,
    celeb: "Special",
  },
  {
    id: 5,
    src: "/ds-img/shefali.svg",
    alt: "Store",
    ulname: "Tarot Shefali ",
    expas: 7,
    reve: 4.95,
    ordr: 6100,
    skill: "Palmistry, Tarot, Neumrology",
    lang: "Punjabi, English",
    prct: 55,
    prctf: 35,
    celeb: "Top Choice",
  },
];
