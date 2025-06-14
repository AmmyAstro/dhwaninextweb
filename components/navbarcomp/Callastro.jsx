"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { FaStarHalfAlt, FaLanguage, FaWallet } from "react-icons/fa";
import CustomButton from "../Custom/CustomButton";
import FilterBar from "../Smcompo/Filter";
import AstroCCard from "./AstroCCard";

export default function Callastro() {
    const [search, setSearch] = useState("");

    const router = useRouter();
  
 
  const goToProfille = () => {
    router.push("/homepage/chatAstro/astroprofile");
  };
  const goToReq = () => {
    router.push("/homepage/chatAstro/ccrequest");
  };
 
  return (
  <section className=" relative p-2 sm:p-5 flex w-full flex-col items-center self-center ">
  
      <FilterBar 
        title="Talk To Astrologer"
      balance={100}
      onRecharge={() => {}}
      onFilter={() => {}}
      onSort={() => {}}
      searchValue={search}
      onSearchChange={e => setSearch(e.target.value)}
    />

      {/* <section className="chatastro-cards-main  items-center flex-wrap gap-3 sm:gap-5 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 justify-around sm:w-[100%] lg:w-[90%] w-[100%]">
        {callastro.map((callass, index) => (
          <div  key={index} className="cursor-pointer">
            <div
              className="relative h-80 md:h-51  w-full p-1 sm:p-1 rounded-lg overflow-hidden shadow-lg bg-cover bg-center back-astro-image"
            >
              <div className="relative h-[100%] p-2 overflow-hidden flex rounded-lg justify-center items-center text-white 	bg-gradient-to-r from-purple-100 via-indigo-100 to-purple-100">
                <div className="celeb-tag absolute -rotate-45 top-2 left-[-35px] z-111">
                  <span className="bg-[#ffd70a] p-1 text-[9px] text-[#000] w-30 inline-block  px-8">{callass.celeb}</span>
                </div>
                <div className="astro-image-price-box flex flex-col md:flex-row items-center justify-between gap-2 md:gap-5">

                  <div className="astro-image-name flex flex-col place-self-center items-center justify-between gap-1 sm:gap-2">
                    <Image
                    
                      src={callass.src}
                      className="w-22 h-22 sm:w-22 sm:h-22 rounded-full border-4 border-yellow-400 shadow-md object-cover"
                      width={50}
                      height={50}
                      loading="lazy"
                      alt={callass.alt}
                      onClick={goToProfille}
                    />
                    <div className="hidden md:flex space-x-4 justify-around w-[80%]">
                      <CustomButton variant={"green"}  onClick={goToReq} className=" transition">
                   
                        <h5 className="text-[#fff] ">Call</h5>
                      </CustomButton>
                    </div>
                  </div>

                  <div className="astrologer-price-skill p-1 bg-gradient-to-r from-violet-200 to-purple-200   rounded-lg flex flex-col items-center justify-center">
                    <div className="astro-name-exp flex flex-col items-center gap-1">
                      <h2    onClick={goToReq} className=" sm:mt-1 text-sm text-black  sm:text-base font-bold">
                        {callass.ulname}
                      </h2>

                      <p className="text-xs text-black font-semibold whitespace-wrap break-all overflow-hidden ">
                        {callass.skill}
                      </p>
                      <div className="lang-bar flex items-center gap-2">
                        <FaLanguage className="text-[#000] text-xl" />
                        <p className="text-xs text-black font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
                          {callass.lang}
                        </p>
                      </div>

                      <span className="flex flex-wrap justify-center items-center gap-1">
                        <p className="text-[10px] text-yellow-300 bg-[#00000880] rounded-lg py-1 px-2 w-fit">
                          Exp: {callass.expas} Yrs
                        </p>
                        <p className="text-[10px] bg-[#00000880] rounded-lg py-1 px-2 w-fit flex items-center gap-2">
                          {callass.reve}
                          <FaStarHalfAlt className="text-yellow-300 text-xs" />
                        </p>
                        <span className="text-[10px] text-yellow-300 flex gap-1 bg-[#00000880] p-1 rounded-lg">
                          {callass.ordr} <h6>Orders</h6>
                        </span>
                      </span>
                    </div>

                    <div className="astrologer-price-box flex items-center justify-center w-full pb-2">
                      <p className="mt-2 text-[10px] text-black font-bold sm:text-xs  flex gap-3 items-center justify-center">
                        <span>Chat : ₹ {callass.prcl}/min</span>
                        <span className="text-red-500 text-[10px]  sm:text-xs line-through">
                          ₹ {callass.prclf}/min
                        </span>
                      </p>
                    </div>

                    <div className=" md:hidden flex space-x-4 justify-around w-[80%]">
                      <CustomButton onClick={goToProfille} variant={"green"} className=" transition">
                
                        <h5 className="text-[#fff] ">Call</h5>
                      </CustomButton>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        ))}
      </section> */}

      <AstroCCard  mode="call"/>

    </section>
  );
}
