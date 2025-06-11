"use client";

import Image from "next/image";
import Link from "next/link";

import { IoFilterOutline, IoSearch } from "react-icons/io5";

export default function Healing() {
  const healing = [
    { name: "Pranic Healing", img: "/ds-img/healnw.jpg", pri: "999", description: "Pranic Healing is a natural, no-touch energy healing technique that aims to balance and harmonize the body's energy.", link: "/homepage/inHealing/pranic" },
    { name: "Child Birth Healing", img: "/ds-img/healnw2.png", pri: "1000", description: "Pregnancy Healing helps you recover from a tough or long birth by improving your physical and emotional well-being.", link: "/homepage/inHealing/child" },
    { name: "Legal Matters Healing", img: "/ds-img/healnw3.jpg", pri: "888", description: "Legal Matters Healing is a specialized energy healing approach aimed at reducing.", link: "/homepage/inHealing/legalmatter" },
    { name: "Prosperity Healing", img: "/ds-img/healnw4.png", pri: "1999", description: "Prosperity Healing is an energy-based healing technique focused on removing energetic.", link: "/homepage/inHealing/prosperity" },
    { name: "Career Healing", img: "/ds-img/healnw5.png", pri: "2999", description: "Career Healing is a focused energy healing technique that helps release mental blocks.", link: "/homepage/inHealing/career" },
    { name: "Medical Healing", img: "/ds-img/healnw6.png", pri: "1001", description: "Medical Healing is an energy-based support system that complements conventional medical.", link: "/homepage/inHealing/medical" },
    { name: "Angel Healing", img: "/ds-img/healnw7.jpg", pri: "800", description: "Angel Healing is a gentle spiritual healing method that involves calling upon divine angelic light.", link: "/homepage/inHealing/angel" },
    { name: "Relationship Healing", img: "/ds-img/healnw8.jpg", pri: "900", description: "A Relationship Healing Session helps to mend emotional wounds and restore harmony relationships.", link: "/homepage/inHealing/relation" },
    { name: "Chakra Healing", img: "/ds-img/healnw9.jpg", pri: "1300", description: "Chakra Healing Sessions help balance and align the body’s energy centers, promoting overall peace.", link: "/homepage/inHealing/chakra" },
    { name: "Reiki Healing", img: "/ds-img/healnw10.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/homepage/inHealing/reiki" },
    { name: "Feng-Shui Healing", img: "/ds-img/hl1.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/homepage/inHealing/feng" },
    { name: "Crystal Healing", img: "/ds-img/hl2.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/homepage/inHealing/crystal" },
    { name: "Ayurveda Healing", img: "/ds-img/hl3.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/homepage/inHealing/veda" },
    { name: "Shamanic Healing", img: "/ds-img/hl4.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/homepage/inHealing/shamanic" },
    { name: "Theta Healing", img: "/ds-img/hl5.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/homepage/inHealing/theta" },
    { name: "Infinity Healing", img: "/ds-img/hl6.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/homepage/inHealing/infinity" },
    { name: "Hypnosis Healing", img: "/ds-img/hl7.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/homepage/inHealing/hypnosis" },
    { name: "Energy Healing", img: "/ds-img/hl8.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/homepage/inHealing/energy" },
    { name: "Sound Healing", img: "/ds-img/hl9.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/homepage/inHealing/sound" },
    { name: "Faith Healing", img: "/ds-img/hl10.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life process.", link: "/homepage/inHealing/faith" },



  ];

  return (
    <section className=" relative p-2 sm:p-5 flex w-full flex-col items-center self-center ">
      <div className="ui-group w-full">
        <div className=" bl-rec text-center flex flex-row items-center gap-5">
          <span className="uproline"></span>

          <form action="#" method="get">
            <span className="dash-span-inp flex items-center">
              <input
                type="search"
                name="search"
                className="dash-inp outline-0 border-0 placeholder:text-[#777] placeholder:text-xs"
                placeholder="Search services here...."
              />
              <IoSearch className="text-[#000]" />
            </span>
          </form>
          <span className="uproline"></span>
        </div>
      </div>

      <div className="healing-card-main grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 py-5 xl:p-5 w-[100%] xl:w-[90%]">
        {healing.map((heal, index) => (
          <div
            key={index}
            className="element-item cat-Service  rounded-[2rem] overflow-hidden bg-[#892be226] shadow-xl text-center"
            data-category="cat-Service"
          >
            <div className="block">

              <div className="relative w-full sm:h-50 h-35 overflow-hidden">
                <Image
                  src={heal.img}
                  alt="healing product"
                  className="w-full h-full object-cover"
                  width={300}
                  height={160}
                  style={{
                    WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                    maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                  }}
                />
              </div>

              <div className="sm:p-2 p-1">
                <h3 className="text-[#8a2be2] font-bold text-base  sm:text-lg mb-1">{heal.name}</h3>

                {/* <div className="inline-block bg-white px-4 py-1 rounded-full text-[#333] text-sm font-semibold shadow-md mb-2">
                  ₹{heal.pri} Per Session
                </div> */}

                <p className="text-xs text-gray-500 hidden sm:block">
                  {heal.description.slice(0, 75)}{heal.description.length > 75 ? '...' : ''}
                </p>

                <div className="mt-1 sm:mt-3 mb-1 flex flex-col lg:flex-row w-full items-center justify-around gap-2 sm:gap-3">
                  <div className="flex flex-col w-full items-center gap-1">
                    <span className="inline-block text-[#8a2be2] bg-white px-2 py-1 rounded-full font-bold text-xs sm:text-base shadow-md">
                      ₹ {heal.pri} <span className="text-[10px] sm:text-xs">Per Session</span>
                    </span>


                  </div>
                  <Link href={heal.link} className="bg-[#8a2be2] w-[80%] text-white px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-base font-medium hover:bg-[#7325c0] transition">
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
