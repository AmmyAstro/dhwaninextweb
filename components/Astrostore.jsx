"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "../app/context/LangContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import useScrollZoom from "@/app/hooks/scrollZoom";

export default function Astrostore() {
  useScrollZoom(".head-wrap");
  const { messages: t } = useLanguage();

  const astrostorepro = [
    {
      name: `${t?.store?.store1 || "499 Store"}`,
      img: "/ds-img/st1.webp",
      href: "https://shop.dhwaniastro.com/collections/499-store",
    },
    {
      name: `${t?.store?.store2 || "Rose Quartz"}`,
      img: "/ds-img/st2.webp",
      href: "https://shop.dhwaniastro.com/collections/rose-quartz",
    },
    {
      name: `${t?.store?.store3 || "God Idols"}`,
      img: "/prblm/godidol.jpg",
      href: "https://shop.dhwaniastro.com/collections/god-idols",
    },
    {
      name: `${t?.store?.store4 || "Buy 1 Get 1"}`,
      img: "/ds-img/st4.webp",
      href: "https://shop.dhwaniastro.com/collections/buy-1-get-1-free",
    },
    {
      name: `${t?.store?.store5 || "Protective Kavach"}`,
      img: "/ds-img/st5.webp",
      href: "https://shop.dhwaniastro.com/collections/kavach",
    },
    {
      name: `${t?.store?.store6 || "Divine Malas"}`,
      img: "/ds-img/st6.webp",
      href: "https://shop.dhwaniastro.com/collections/mala",
    },
    {
      name: `${t?.store?.store7 || "Pendants & Charms"}`,
      img: "/prblm/penchar.jpg",
      href: "https://shop.dhwaniastro.com/collections/pendants",
    },
    {
      name: `${t?.store?.store8 || "Crystal Tree"}`,
      img: "/ds-img/st8.webp",
      href: "https://shop.dhwaniastro.com/collections/crystal-tree",
    },
  ];

  return (
    <section className="products_service_new mt-2 self-center sm:max-w-7xl w-full p-4 relative">
      <div className="container">
        <h1
          dangerouslySetInnerHTML={{
            __html: t?.store?.heading || "About Dhwani Shop",
          }}
          className="relative head-wrap text-[#2f1254] text-md sm:text-xl lg:text-2xl py-1 sm:py-5 text-center font-semibold"
        ></h1>

        <div className="relative w-full">
          <div className="absolute top-[55%] sm:left-[-5px] -left-2.5 lg:left-[-50px] transform -translate-y-1/2 z-10">
            <button aria-label="Previous Store Item" className="swiper-button-prev-str">‹</button>
          </div>
          <div className="absolute top-[55%] sm:right-[-5px] -right-2.5 lg:right-[-50px] transform -translate-y-1/2 z-10">
            <button aria-label="Next Store Item" className="swiper-button-next-str">›</button>
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={4}
            navigation={{
              nextEl: ".swiper-button-next-str",
              prevEl: ".swiper-button-prev-str",
            }}
            autoplay={false}
            loop={true}
            className="astrostoreSwiper"
            style={{
              "--swiper-navigation-color": "#2f1254",
              "--swiper-navigation-size": "25px",
            }}
            breakpoints={{
              320: { slidesPerView: 2, spaceBetween: 10 },
              480: { slidesPerView: 2, spaceBetween: 15 },
              768: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 4, spaceBetween: 20 },
            }}
          >
            {astrostorepro.map((astrostr, index) => (
              <SwiperSlide key={index}>
                <Link
                  href={astrostr.href}
                  target="_blank"
                  className="prblm-card-top head-wrap flex items-center justify-center sm:w-75 sm:h-55 xl:min-w-70 xl:h-60 min-w-40 sm:min-w-55 h-40 relative"
                >
                  <Image
                    className="store-img-home rounded-xl"
                    src={astrostr.img}
                    unoptimized
                    height={120}
                    width={120}
                    loading="lazy"
                    alt="Astro Store Item"
                  />
                  <div className="flex items-center justify-center absolute bottom-2 w-full left-0">
                    <h3 className="prblm-txt w-[90%] rounded-full border justify-self-center self-center place-self-center text-xs sm:text-sm lg:text-base text-center bg-white/80 backdrop-blur-md shadow-md">
                      {astrostr.name}
                    </h3>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
