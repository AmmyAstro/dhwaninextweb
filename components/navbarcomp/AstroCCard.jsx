"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { FaStarHalfAlt, FaLanguage } from "react-icons/fa";
import CustomButton from "../Custom/CustomButton";
import { chatAstroData, callAstroData } from "./ccastrodata";
export const astroData = [...chatAstroData, ...callAstroData];


export default function AstroCCard({ mode }) {
  const [search, setSearch] = useState("");
  const router = useRouter();

 const goToProfile = (id) => {
  router.push(`/homepage/${mode}Astro/astroprofile/${id}`);
};

const goToRequest = () => {
  router.push(`/homepage/${mode}Astro/ccrequest`);
};

  const buttonLabel = mode === "call" ? "Call" : "Chat";
 const astroData = mode === "call" ? callAstroData : chatAstroData;


  return (
    <section className="relative p-2 sm:p-5 flex w-full flex-col items-center">

      <section className="chatastro-cards-main items-center flex-wrap gap-3 sm:gap-5 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 justify-around w-full lg:w-[95%]">
        {astroData.map(astro => (
          <div key={astro.id}  className="cursor-pointer overflow-hidden">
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
                     onClick={() => goToProfile(astro.id)}
                    />
                    <div className="hidden md:flex space-x-4 justify-around w-[80%]">
                      <CustomButton variant="green" onClick={goToRequest}>

                        <h5 className="text-[#fff] ">{buttonLabel}</h5>
                      </CustomButton>
                    </div>
                  </div>
                  <div className="astrologer-price-skill p-1 bg-gradient-to-r from-violet-200 to-purple-200   rounded-lg flex flex-col items-center justify-center">
                    <div className="astro-name-exp flex flex-col items-center gap-1">

                      <h2 onClick={() => goToProfile(astro.id)} className=" sm:mt-1 text-sm text-black  sm:text-base font-bold">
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
                        {buttonLabel}: ₹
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

