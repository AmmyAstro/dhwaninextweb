"use client";

import Image from "next/image";
import Link from "next/link";
// import styles from "./NavBar.module.css"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useLanguage } from "@/app/context/LangContext";
import useScrollZoom from "@/Hooks/scrollZoom";
export default function Problembase() {
  useScrollZoom(".head-wrap, .prob-wrap");
  const { messages: t } = useLanguage();

  const chathorobox = [

    {
      id: 7,
      src: "/prblm/marriage.webp",
      alt: "Marriage",
      ulname: `${t.problem.prob7 || 'Marriage'}`,
      href: "/marriage",

    },
    {
      id: 6,
      src: "/prblm/educat.webp",
      alt: "Education",
      ulname: `${t.problem.prob6 || 'Education'}`,
      href: "/education",

    },
    {
      id: 1,
      src: "/ds-img/love1.webp",
      alt: "Love",
      ulname: `${t.problem.prob1 || 'Love'}`,
      href: "/problemLove",
    },

    {
      id: 2,
      src: "/ds-img/jobb.webp",
      alt: "Job",
      ulname: `${t.problem.prob2 || 'Job'}`,
      href: "/jobprob",

    },
    {
      id: 3,
      src: "/prblm/moneyy.webp",
      alt: "Money & Fame",
      ulname: `${t.problem.prob3 || 'Money & Fame'}`,
      href: "/moneyprob",

    },
    {
      id: 4,
      src: "/prblm/healthpr.webp",
      alt: "Health",
      ulname: `${t.problem.prob4 || 'Health'}`,
      href: "/health",

    },
    {
      id: 5,
      src: "/prblm/pregg.jpeg",
      alt: "Pregnancy",
      ulname: `${t.problem.prob5 || 'Pregnancy'}`,
      href: "/pregnancy",

    },


  ];





  return (
    <section>
      <section className="relative w-full mx-auto py-5 sm:py-10 px-4">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <Image
              src="/ds-img/ZODIAC-CONSTELL.webp"
              alt="Background"
              fill
              className="object-cover opacity-30"
              priority={false}
            />
          </div>
        </div>

        <div className="service-horocope flex flex-col items-center justify-center">
          <div className="healing_service_new mt-0 self-center sm:max-w-7xl w-full  p-1 ">
            <div className="head-wrap">
              <h1 dangerouslySetInnerHTML={{ __html: t?.problem?.heading || "Get expert astrological guidance to overcome  your problems & challenges" }} className="text-[#2f1254] text-md sm:text-xl lg:text-2xl sm:py-4 pb-3 text-center font-semibold">
              </h1>
            </div>

            <div className="problem-base-card flex overflow-x-auto overflow-y-hidden py-2.5">
              <div className="slider-horo-home  w-full ">
                <div className="absolute top-[59%] sm:left-[-5px] left-[5px] lg:left-[50px] transform -translate-y-1/2 z-10">
                  <button aria-label="Previous Problem" className="swiper-button-prev-blg">‹</button>
                </div>
                <div className="absolute top-[59%] sm:right-[-5px] right-1 lg:right-[50px] transform -translate-y-1/2 z-10">
                  <button aria-label="Next Problem" className="swiper-button-next-blg">›</button>
                </div>
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  spaceBetween={20}
                  slidesPerView={4}
                  navigation={{
                    nextEl: ".swiper-button-next-blg",
                    prevEl: ".swiper-button-prev-blg",
                  }}
                  // pagination={{ clickable: true }}
                  autoplay={false}
                  loop={true}
                  className="mySiperblog"
                  style={{
                    "--swiper-navigation-color": "#fff",
                    "--swiper-navigation-size": "25px",

                  }}
                  breakpoints={{
                    320: {
                      slidesPerView: 2,
                      spaceBetween: 10,
                    },
                    480: {
                      slidesPerView: 2,
                      spaceBetween: 15,
                    },
                    768: {
                      slidesPerView: 4,
                      spaceBetween: 15,
                    },
                    1024: {
                      slidesPerView: 4,
                      spaceBetween: 20,
                    },
                    1280: {
                      slidesPerView: 4,
                      spaceBetween: 20,
                    },
                  }}
                >
                  {chathorobox.map((chatbox) => (
                    <SwiperSlide key={chatbox.id}>

                      <Link href={chatbox.href}
                        key={chatbox.id}
                        className="prob-wrap prblm-card-top flex items-center justify-center sm:w-75 sm:h-55 xl:min-w-70 xl:h-60 min-w-40 sm:min-w-55 h-40"
                      >
                        <Image

                          src={chatbox.src}
                          className="prblm-image "
                          width={35}
                          height={35}
                          alt="Image 1"
                          unoptimized
                          loading="lazy"
                        />
                        <div className="flex items-center justify-center absolute bottom-2 w-full left-0">
                          <h2 className="prblm-txt w-[90%] rounded-full border justify-self-center self-center place-self-center text-xs sm:text-sm lg:text-base ">
                            {chatbox.ulname}
                          </h2>
                        </div>
                      </Link>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>

          </div>



        </div>
      </section>
    </section>
  );
}
