"use client"; // Required for interactive UI in Next.js 13+

import useScrollZoom from "@/app/Hooks/scrollZoom";
import Image from "next/image";
import Link from "next/link";

export default function Astrostore() {
  useScrollZoom(".head-wrap");
  const astrostorepro = [
    { name: "499 Store", img: "/ds-img/st1.webp", href: "https://shop.dhwaniastro.com/collections/499-store", },
    { name: "Rose Quartz", img: "/ds-img/st2.webp", href: "https://shop.dhwaniastro.com/collections/rose-quartz" },
    { name: "God Idols", img: "/prblm/godidol.jpg", href: "https://shop.dhwaniastro.com/collections/god-idols" },
    { name: "Buy 1 Get 1", img: "/ds-img/st4.webp", href: "https://shop.dhwaniastro.com/collections/buy-1-get-1-free" },
    { name: "Protective Kavach", img: "/ds-img/st5.webp", href: "https://shop.dhwaniastro.com/collections/kavach" },
    { name: "Divine Malas", img: "/ds-img/st6.webp", href: "https://shop.dhwaniastro.com/collections/mala" },
    { name: "Pendants & Charms", img: "/prblm/penchar.jpg", href: "https://shop.dhwaniastro.com/collections/pendants" },
    { name: "Crystal Tree", img: "/ds-img/st8.webp", href: "https://shop.dhwaniastro.com/collections/crystal-tree" },
  ];
  return (
    <section className="products_service_new  mt-2 self-center sm:max-w-7xl w-full  p-4 ">
      <div className="container">
        <h1 className="relative head-wrap text-[#2f1254] text-md sm:text-xl lg:text-2xl py-1  sm:py-5 text-center font-semibold">
          • Get the Best Picks & Trending Products at <strong>Dhwani Store</strong> •
        </h1>

        <div className="main-product-store-home ">
          {astrostorepro.map((astrostr, index) => (
            <Link href={astrostr.href} key={index} target="-" className="prblm-card-top head-wrap flex items-center justify-center sm:w-75 sm:h-55 xl:min-w-70 xl:h-60 min-w-40 sm:min-w-55 h-40">
              <Image className="store-img-home"
                src={astrostr.img} unoptimized
                height={120} width={120} loading="lazy" alt="Horoscope Sign" />
              <div className="flex items-center justify-center absolute bottom-2 w-[100%] left-0">
                <h3 className="prblm-txt w-[90%] rounded-full border justify-self-center self-center place-self-center text-xs sm:text-sm lg:text-base ">
                  {astrostr.name}
                </h3>
              </div>
            </Link>
          ))};


        </div>
      </div>
    </section>
  )
};