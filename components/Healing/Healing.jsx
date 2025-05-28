"use client";

import Image from "next/image";
import Link from "next/link";

import { IoFilterOutline, IoSearch } from "react-icons/io5";

export default function Healing() {
  const healing = [
    { name: "Pranic Healing", img: "/ds-img/healnw.jpg", pri: "999", description: "Pranic Healing is a natural, no-touch energy healing technique that aims to balance and harmonize the body's energy.", link:"/homepage/inHealing/pranic" },
    { name: "Child Birth Healing", img: "/ds-img/healnw2.png", pri: "1000", description: "Pregnancy Healing helps you recover from a tough or long birth by improving your physical and emotional well-being.", link:"/homepage/inHealing/child"  },
    { name: "Legal Matters Healing", img: "/ds-img/healnw3.jpg", pri: "888", description: "Legal Matters Healing is a specialized energy healing approach aimed at reducing emotional distress, fear, and negativity associated with legal conflicts. It works by cleansing the energy field of stress, anxiety, and karmic blocks that may be influencing the situation, promoting mental clarity, emotional stability, and attracting favorable outcomes through positive energy alignment." , link:"/homepage/inHealing/legalmatter" },
    { name: "Prosperity Healing", img: "/ds-img/healnw4.png", pri: "1999", description: "Prosperity Healing is an energy-based healing technique focused on removing energetic blockages related to wealth, success, and abundance. It helps align your thoughts, emotions, and energy with the vibration of prosperity, clearing limiting beliefs and attracting financial growth, opportunities, and overall well-being.", link:"/homepage/inHealing/prosperity"  },
    { name: "Career Healing", img: "/ds-img/healnw5.png", pri: "2999", description: "Career Healing is a focused energy healing technique that helps release mental blocks, self-doubt, and negative patterns affecting your professional growth. It aligns your energy with clarity, confidence, and purpose—supporting better decision-making, attracting new opportunities, and creating a fulfilling career path.", link:"/homepage/inHealing/career"  },
    { name: "Medical Healing", img: "/ds-img/healnw6.png", pri: "1001", description: "Medical Healing is an energy-based support system that complements conventional medical treatments by accelerating the body's natural healing processes. It works by cleansing diseased energy, strengthening the aura, and promoting overall vitality—helping the body recover more effectively from illness, surgery, or chronic conditions.", link:"/homepage/inHealing/medical"  },
    { name: "Angel Healing", img: "/ds-img/healnw7.jpg", pri: "800", description: "Angel Healing is a gentle spiritual healing method that involves calling upon divine angelic beings for guidance, protection, and emotional healing. It helps clear negative energies, restore inner peace, and bring comfort, clarity, and hope by connecting you with higher vibrations of love and light.", link:"/homepage/inHealing/angel"  },
    { name: "Relationship Healing", img: "/ds-img/healnw8.jpg", pri: "900", description: "A Relationship Healing Session helps to mend emotional wounds and restore harmony between partners. It promotes open communication, fosters forgiveness, and deepens understanding, allowing couples to reconnect on a heartfelt level. By releasing past hurts and negative patterns, these sessions create space for renewed trust, love, and emotional balance, supporting healthier and more fulfilling relationships.", link:"/homepage/inHealing/relation"  },
    { name: "Chakra Healing", img: "/ds-img/healnw9.jpg", pri: "1300", description: "Chakra Healing Sessions help balance and align the body’s energy centers, promoting overall physical, emotional, and spiritual well-being. By clearing blockages in the chakras, these sessions enhance energy flow, reduce stress, and improve mental clarity. They support emotional release, boost vitality, and foster a sense of inner harmony and peace." , link:"/homepage/inHealing/chakra" },
    { name: "Reiki Healing", img: "/ds-img/healnw10.jpg", pri: "1400", description: "Reiki Healing is a gentle, hands-on energy healing technique that channels universal life force energy to promote physical, emotional, and spiritual well-being. It helps to reduce stress, alleviate pain, and accelerate the body’s natural healing process.", link:"/homepage/inHealing/reiki"  },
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
            <div  className="block">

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
