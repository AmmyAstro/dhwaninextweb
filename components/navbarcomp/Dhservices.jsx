"use client";

import Image from "next/image";
import Link from "next/link";

import { IoFilterOutline, IoSearch } from "react-icons/io5";

export default function Dhservices() {
  const dhservice = [
    {
      name: "Healing",
      img: "/ds-img/ser1.webp",
      href: "/homepage/inHealing",
    },
    {
      name: "Puja",
      img: "/ds-img/ser2.webp",
      href: "https://shop.dhwaniastro.com/collections/online-puja"
    },
    {
      name: "Face Reading",
      img: "/ds-img/ser3.webp",
      href: "/homepage/Inhealing",
    },
    {
      name: "Past Life Regression",
      img: "/ds-img/ser4.webp",
      href: "/homepage/Inhealing",
    },
    {
      name: "Spells",
      img: "/ds-img/ser5.webp",
      href: "/homepage/spelling"
    },
    {
      name: "Birth Time Rectification",
      img: "/ds-img/ser6.webp",
      href: "/homepage/Inhealing",
    },
    {
      name: "Pendulum Dowsing",
      img: "/ds-img/ser7.webp",
      href: "/homepage/Inhealing",
    },
  ];

  return (
    <section aria-label="Healing Services List" className=" relative p-2 sm:p-5 flex w-full flex-col items-center self-center ">
      <div className="ui-group w-full">
        <div className=" bl-rec text-center flex flex-row items-center gap-5">
          <span className="uproline"></span>

          <form action="#" method="get">
            <span className="dash-span-inp flex items-center">
              <input
                type="search"
                name="search"
                aria-label="Search for all the services..."
                className="dash-inp py-1 outline-0 text-black text-[14px] border-0 placeholder:text-[#777] placeholder:text-xs"
                placeholder="Search services here...."
              />
              <IoSearch className="text-[#000]" />
            </span>
          </form>
          <span className="uproline"></span>
        </div>
      </div>
   

      <div className="healing-card-main grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 py-5 xl:p-5 w-[100%] xl:w-[90%]">
        {dhservice.map((dhser, index) => (
          <div
            key={index}
            className="element-item cat-Service  rounded-[2rem] overflow-hidden bg-[#892be226] shadow-xl text-center"
            data-category="cat-Service"
          >
            <div className="block">
              <div className="relative w-full sm:h-50 h-35 overflow-hidden">
                <Image
                  src={dhser.img}
                  alt="Dhwani Astro services image"
                  className="w-full h-full object-cover"
                  width={300}
                  height={160}
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 90%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to bottom, black 90%, transparent 100%)",
                  }}
                />
              </div>

              <div className="sm:p-2 p-1">
                <h3 className="text-[#8a2be2] font-bold text-base  sm:text-lg mb-1">
                  {dhser.name}
                </h3>

                <div className="mt-1 sm:mt-1 mb-1 flex flex-col lg:flex-row w-full items-center justify-around gap-2 sm:gap-3">
                  <Link
                    href={dhser.href}   aria-label={`Explore ${dhser.name} service`}
                    className="bg-[#8a2be2] w-[60%] text-white px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-base hover:bg-[#7325c0] transition">
                    Explore Now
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
