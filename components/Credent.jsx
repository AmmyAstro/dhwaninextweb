"use client";

import useScrollZoom from "@/app/Hooks/scrollZoom";
import Image from "next/image";
import Link from "next/link";
// import styles from "./NavBar.module.css"

export default function Credent() {
  useScrollZoom(".head-wrap");
  const creden = [
    {
      id: 1,
      ulname: "Spiritual Connection",
      src: "/ds-img/heal2.webp",
      clr: "#e9d4ff"
    },
    {
      id: 2,
      ulname: " 100%  Transparency",
      src: "/ds-img/transparency.webp",
      clr: "#ddd6ff"
    },
    {
      id: 3,
      ulname: " Free Shipping",
      src: "/ds-img/free-shipping.webp",
      clr: "#f6cfff"
    },
    {
      id: 4,
      ulname: "Certified Products",
      src: "/ds-img/contract.webp",
      clr: "#e9d4ff"
    },

    {
      id: 5,
      ulname: " Abhimantarit Items",
      src: "/ds-img/chdwa-rem.webp",
      clr: "#ddd6ff"
    },

    {
      id: 6,
      ulname: "Handcrafted ",
      src: "/ds-img/hand-made.png",
      clr: "#f6cfff"
    },


  ];

  const glances = [
    { id: 1, ulname: " Licensed  Guide", src: "/ds-img/contract.webp", },
    { id: 2, ulname: " Astrologers", exp: "2K", src: "/ds-img/teamwork.webp", },
    { id: 3, ulname: "Customer Base", exp: "50 Lakh", src: "/ds-img/global-user.webp", },
    { id: 4, ulname: "Kundali Served", exp: "200K+", src: "/ds-img/kundli.webp", },
    { id: 5, ulname: "Consultaions", exp: "100K+", src: "/ds-img/talk.webp", },
    { id: 6, ulname: "   Authentic  Products ", src: "/ds-img/transparency.webp", },
  ];
  return (
    <section>
      <div className="discuss-expert px-3">
        <div className="astro-paid-consultation flex flex-col gap-4 items-center justify-center">
          <h1 className="relative head-wrap text-[#2f1254] text-md sm:text-xl lg:text-2xl text-center font-semibold">
            • Dhwani Astro <strong>Promises & Credentials At a glance</strong> •
          </h1>
          <div className="relative py-3  sm:max-w-7xl w-full grid md:grid-cols-6 grid-cols-3  sm:gap-3 lg:gap-6 gap-4 z-10">
            {creden.map((cred) => (
              <div
                key={cred.id} style={{ backgroundColor: cred.clr }}
                className=" pro-card-top head-wrap flex-col gap-1  rounded-2xl shadow-lg p-3 text-center flex  items-center justify-center">
                <Image
                  src={cred.src}
                  className="w-8 sm:w-10 lg:w-13"
                  alt="da image"
                  width={20}
                  height={20}
                  loading="lazy"
                  unoptimized
                />
                <h3 className="text-xs sm:text-sm lg:text-base text-[#2f1254]  ">

                  {cred.ulname}
                </h3>
              </div>
            ))}
          </div>

          <div className="relative bg-[#dfc7fd] rounded-2xl p-5  py-6 sm:py-10  sm:max-w-7xl w-full grid md:grid-cols-6 grid-cols-3   gap-3 z-10">
            {glances.map((glan) => (
              <div
                key={glan.id}
                className=" pro-card-top flex-col justify-between gap-1 head-wrap bg-[#fff]  rounded-2xl shadow-lg p-1 text-center flex items-center "
              >
                <Image
                  src={glan.src}
                  className="w-8 sm:w-10 lg:w-13"
                  width={20}
                  height={20}
                  loading="lazy"
                  alt="da image"
                  unoptimized
                />
                <div className="flex flex-col gap-0">   <h3 className=" text-xs sm:text-sm font-semibold lg:text-base text-[#2f1254] ">{glan.exp}    </h3>
                  <span className="text-base sm:text-sm lg:text-sm text-[#2f1254] ">{glan.ulname}</span> </div>

              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
