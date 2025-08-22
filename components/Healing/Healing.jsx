"use client";

import Image from "next/image";
import Link from "next/link";

import { IoFilterOutline, IoSearch } from "react-icons/io5";
import CustomInput from "../Custom/CustomInput";
import Searchtop from "../Smcompo/Searchtop";
import useScrollZoom from "@/app/Hooks/scrollZoom";

export default function Healing() {
  useScrollZoom(".head-wrap");
  const healing = [
    { name: "Pranic Healing", img: "/ds-img/healnw.jpg", pri: "999", description: "Pranic Healing is a natural, no-touch energy healing technique that aims to balance and harmonize the body's energy.", link: "/inHealing/pranic" },
    { name: "Child Birth Healing", img: "/ds-img/healnw2.png", pri: "1000", description: "Pregnancy Healing helps you recover from a tough or long birth by improving your physical and emotional well-being.", link: "/inHealing/child" },
    { name: "Legal Matters Healing", img: "/ds-img/healnw3.jpg", pri: "888", description: "Legal Matters Healing is a specialized energy healing approach aimed at reducing.", link: "/inHealing/legalmatter" },
    { name: "Prosperity Healing", img: "/ds-img/healnw4.png", pri: "1999", description: "Prosperity Healing is an energy-based healing technique focused on removing energetic.", link: "/inHealing/prosperity" },
    { name: "Career Healing", img: "/ds-img/healnw5.png", pri: "2999", description: "Career Healing is a focused energy healing technique that helps release mental blocks.", link: "/inHealing/career" },
    { name: "Medical Healing", img: "/ds-img/healnw6.png", pri: "1001", description: "Medical Healing is an energy-based support system that complements conventional medical.", link: "/inHealing/medical" },
    { name: "Angel Healing", img: "/ds-img/healnw7.jpg", pri: "800", description: "Angel Healing is a gentle spiritual healing method that involves calling upon divine angelic light.", link: "/inHealing/angel" },
    { name: "Relationship Healing", img: "/ds-img/healnw8.jpg", pri: "900", description: "A Relationship Healing Session helps to mend emotional wounds and restore harmony relationships.", link: "/inHealing/relation" },
    { name: "Chakra Healing", img: "/ds-img/healnw9.jpg", pri: "1300", description: "Chakra Healing Sessions help balance and align the body’s energy centers, promoting overall peace.", link: "/inHealing/chakra" },
    { name: "Reiki Healing", img: "/ds-img/healnw10.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/inHealing/reiki" },
    { name: "Feng-Shui Healing", img: "/ds-img/hl1.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/inHealing/feng" },
    { name: "Crystal Healing", img: "/ds-img/hl2.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/inHealing/crystal" },
    { name: "Ayurveda Healing", img: "/ds-img/hl3.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/inHealing/veda" },
    { name: "Shamanic Healing", img: "/ds-img/hl4.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/inHealing/shamanic" },
    { name: "Theta Healing", img: "/ds-img/hl5.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/inHealing/theta" },
    { name: "Infinity Healing", img: "/ds-img/hl6.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/inHealing/infinity" },
    { name: "Hypnosis Healing", img: "/ds-img/hl7.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/inHealing/hypnosis" },
    { name: "Energy Healing", img: "/ds-img/hl8.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/inHealing/energy" },
    { name: "Sound Healing", img: "/ds-img/hl9.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/inHealing/sound" },
    { name: "Faith Healing", img: "/ds-img/hl10.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/inHealing/faith" },



  ];

  return (
    <section className="relative flex flex-col items-center self-center w-full p-2 sm:p-5">
      {/* <div className="w-full ui-group">
        <div className="flex flex-row items-center gap-5 text-center bl-rec">
          <span className="uproline"></span>

          <form action="#" method="get">
            <span className="dash-span-inp w-[23rem] rounded-full bg-white flex items-center">

              <CustomInput
                type="search"
                name="search"
                className="dash-inp focus:none text-black focus:ring-0 outline-0 border-0 placeholder:text-[#666] placeholder:text-xs"
                placeholder="Looking for something? Just type it..."
              />
              <IoSearch className="text-[#000]" />
            </span>
          </form>
          <span className="uproline"></span>
        </div>
      </div> */}
      <Searchtop/>

      <div className="healing-card-main grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 py-5 xl:p-5 w-[100%] xl:w-[90%]">
        {healing.map((heal, index) => (
          <div
            key={index}
            className="element-item head-wrap cat-Service  rounded-[2rem] overflow-hidden bg-[#892be226] shadow-xl text-center"
            data-category="cat-Service"
          >
            <div className="block">

              <div className="relative w-full overflow-hidden sm:h-50 h-35">
                <Image
                  src={heal.img}
                  alt="healing product"
                  className="object-cover w-full h-full"
                  width={300}
                  height={160}
                  style={{
                    WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                    maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                  }}
                />
              </div>

              <div className="p-1 sm:p-2">
                <h3 className="text-[#8a2be2] font-bold text-base  sm:text-lg mb-1">{heal.name}</h3>

                {/* <div className="inline-block bg-white px-4 py-1 rounded-full text-[#333] text-sm font-semibold shadow-md mb-2">
                  ₹{heal.pri} Per Session
                </div> */}

                <p className="hidden text-xs text-gray-500 sm:block">
                  {heal.description.slice(0, 75)}{heal.description.length > 75 ? '...' : ''}
                </p>

                <div className="flex flex-col items-center justify-around w-full gap-2 mt-1 mb-1 sm:mt-3 lg:flex-row sm:gap-3">
                  <div className="flex flex-col items-center w-full gap-1">
                    <span className="inline-block text-[#8a2be2] bg-white px-2 py-1 rounded-full font-bold text-xs sm:text-base shadow-md">
                      ₹ {heal.pri} <span className="text-[10px] sm:text-xs">Per Session</span>
                    </span>


                  </div>
                  <Link href={heal.link} 
                  className="bg-[#8a2be2] w-[80%] text-white px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-base font-medium hover:bg-[#7325c0] transition">
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          </div>

        ))}
      </div>
    </section>
  );
}
