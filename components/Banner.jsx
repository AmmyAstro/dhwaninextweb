"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useState, useEffect } from "react";

export default function Banner() {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const handleImageLoad = () => {
    if (swiperInstance) swiperInstance.update();
  };

  // ✅ Detect screen size once on mount and on resize
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // ✅ Common slide generator
  const slides = [
    { desktop: "/frame-banner.webp", mobile: "/ds-img/mobvw.png" },
    { desktop: "/dhwaniastro.webp", mobile: "/ds-img/mobvw.png" },
    { desktop: "/ds-img/banner2.webp", mobile: "/ds-img/mobvw.png" },
    { desktop: "/ds-img/banner3.webp", mobile: "/ds-img/mobvw.png" },
  ];

  return (
    <div className="slider-banner-home w-full flex items-center justify-center">
      <Swiper
        onSwiper={setSwiperInstance}
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{ clickable: true }}
        loop={true}
        observer={true}
        observeParents={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        className="mySwiper flex items-center justify-center"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <Image
              src={isMobile ? slide.mobile : slide.desktop}
              alt={`Slide ${i + 1}`}
              width={1000}
              height={450}
              className="w-full h-[250px] sm:h-[215px] lg:h-[450px] object-cover"
              onLoad={handleImageLoad}
              priority={i === 0}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
