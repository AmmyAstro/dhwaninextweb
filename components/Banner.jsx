"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import dynamic from "next/dynamic";

const slides = [
  { desktop: "/frame-banner.webp", mobile: "/ds-img/mobvw.png" },
  { desktop: "/dhwaniastro.webp", mobile: "/ds-img/mobvw.png" },
  { desktop: "/ds-img/banner2.webp", mobile: "/ds-img/mobvw.png" },
  { desktop: "/ds-img/banner3.webp", mobile: "/ds-img/mobvw.png" },
];
const SwiperStyles = dynamic(() => import("./Custom/SwiperStyles"), { ssr: false });

export default function Banner() {

  return (
    <div className="slider-banner-home w-full overflow-hidden ">
      <SwiperStyles />

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={1}
        spaceBetween={0}
        loop={true}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}

        // Keep only resize ON
 
        updateOnWindowResize={true}
       resizeObserver={false} 
        observer={false}
        observeParents={false}
        watchOverflow={false}
        autoHeight={false}

        className="mySwiper w-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-[230px] sm:h-[215px] lg:h-[450px]">
              <Image
                priority={i === 0}  
                loading={i === 0 ? "eager" : "lazy"}
                src={slide.desktop}
                alt=""
                fill
                
                className="object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  );
}
