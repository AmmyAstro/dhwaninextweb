"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const BannerSwiper = dynamic(
  () => import("./Custom/BannerSwiper.clientt"),
  { ssr: false }
);

export default function Banner() {
  const [showSwiper, setShowSwiper] = useState(false);

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      requestIdleCallback(() => setShowSwiper(true));
    } else {
      setTimeout(() => setShowSwiper(true), 300);
    }
  }, []);

  return (
    <div className="slider-banner-home w-full overflow-hidden">
      <div
        className="
          relative w-full 
          h-[230px] 
          sm:h-[215px] 
          lg:h-[450px]
        "
      >
        {!showSwiper && (
          <Image
            src="/frame-banner.webp"
            alt="Banner"
            fill
            priority
            className="object-cover"
          />
        )}

       
        {showSwiper && <BannerSwiper />}
      </div>
    </div>
  );
}
