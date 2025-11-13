"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const slides = [
  { desktop: "/frame-banner.webp", mobile: "/ds-img/mobvw.png" },
  { desktop: "/dhwaniastro.webp", mobile: "/ds-img/mobvw.png" },
  { desktop: "/ds-img/banner2.webp", mobile: "/ds-img/mobvw.png" },
  { desktop: "/ds-img/banner3.webp", mobile: "/ds-img/mobvw.png" },
];

export default function Banner() {
  return (
    <div className="slider-banner-home w-full flex items-center justify-center">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        className="mySwiper"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <Image
              src={slide.desktop}
              alt=""
              width={1000}
              height={450}
              sizes="100vw"
              priority={i === 0}
              loading={i === 0 ? "eager" : "lazy"}
              className="w-full h-[230px] sm:h-[215px] lg:h-[450px] object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
