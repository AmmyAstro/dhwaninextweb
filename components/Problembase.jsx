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


  // const horoscopes = [
  //   { name: "Aries", img: "/ds-img/ARIESn.webp" },
  //   { name: "Taurus", img: "/ds-img/Taurusn.webp" },
  //   { name: "Cancer", img: "/ds-img/cancern.webp" },
  //   { name: "Leo", img: "/ds-img/LEO.webp" },
  //   { name: "Virgo", img: "/ds-img/virgon.webp" },
  //   { name: "Libra", img: "/ds-img/LIBRAn.webp" },
  //   { name: "Scorpio", img: "/ds-img/Scorpio.webp" },
  //   { name: "Sagittarius", img: "/ds-img/SAGITTARIUSn.webp" },
  //   { name: "Capricorn", img: "/ds-img/CAPRICORNn.webp" },
  //   { name: "Aquarius", img: "/ds-img/Aquariusn.webp" },
  //   { name: "Gemini", img: "/ds-img/GEMINIn.webp" },
  //   { name: "Pisces", img: "/ds-img/PISCESn.webp" },
  // ];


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
                          <h3 className="prblm-txt w-[90%] rounded-full border justify-self-center self-center place-self-center text-xs sm:text-sm lg:text-base ">
                            {chatbox.ulname}
                          </h3>
                        </div>
                      </Link>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>

          </div>

          {/* <div className="horoscope-swipe sm:max-w-7xl w-full">
            <div className="horo-text p-2 py-1">
              <h1 className="text-[#2f1254] text-md sm:text-2xl pt-4 text-center font-semibold">
                • FREE <strong>HOROSCOPE</strong> •
              </h1>
              <p className="text-[#2f1254] text-[12px] sm:text-base text-center">
                You can solve the universe's riddles with our horoscopes. Our
                astrological knowledge will assist you in making plans for a
                better and brighter future.
              </p>
            </div>

            <div className="slider-horo-home  w-full ">
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={20}
                slidesPerView={4}
                navigation={true}
                // pagination={{ clickable: true }}
                autoplay={false}
                loop={true}
                className="mySwiperhoro"
                style={{
                  "--swiper-navigation-color": "#fff",   
                  "--swiper-navigation-size": "25px",
               
                }}
                breakpoints={{
                  320: {
                    slidesPerView: 4, 
                    spaceBetween: 10,
                  },
                  480: {
                    slidesPerView: 4, 
                    spaceBetween: 15,
                  },
                  768: {
                    slidesPerView: 5, 
                    spaceBetween: 15,
                  },
                  1024: {
                    slidesPerView: 7, 
                    spaceBetween: 20,
                  },
                  1280: {
                    slidesPerView: 7, 
                    spaceBetween: 20,
                  },
                }}
              >
                {horoscopes.map((sign, index) => (
                  <SwiperSlide key={index}>
                    <Link href="#">
                      <Image
                        className="horo-img-home w-23 h-23 sm:w-28 sm:h-28 xl:w-34 xl:h-36 "
                        src={sign.img}
                        height={100}
                        width={100}
                        loading="lazy"
                        alt={`${sign.name} Horoscope Sign`}
                      />
                    </Link>
                  </SwiperSlide>
                ))}
            
              </Swiper>

            </div>
          </div> */}


        </div>
      </section>
    </section>
  );
}
