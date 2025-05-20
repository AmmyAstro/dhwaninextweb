"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Astroserv() {
  const astroservices = [
    { name: "Muhurata Consultation", img: "/prblm/muhuimage.png", link: "/homepage/muhurata", },
    { name: "Match Making", img: "/ds-img/match-mak.png", link: "/homepage/matching", },
    { name: "Health Consultation", img: "/ds-img/Medical.jpg", link: "/homepage/healthcon", },
    { name: "Child Related Consultation", img: "/ds-img/childbirth.jpg", link: "/homepage/child", },
    { name: "Property/Land/House Consultation", img: "/ds-img/Property.jpeg", link: "/homepage/property", },
    { name: "Legal Case Consultation", img: "/ds-img/legal-astro.jpg", link: "/homepage/legal", },
    { name: "Business Consultation", img: "/ds-img/buisness.png", link: "/homepage/business", },
    { name: "Marriage / Relationship", img: "/ds-img/marriage.webp", link: "/homepage/marriagecon", },
    { name: "Yearly Chart Prediction", img: "/ds-img/fn.jpg", link: "/homepage/yearlyy", },

  ];
  return (
    <section className="healing_service_new mt-2 self-center sm:max-w-7xl w-full  p-4 ">
      <div className="container">
        <h1 className="relative text-[#2f1254] text-md sm:text-xl lg:text-2xl py-1  sm:py-5 text-center font-semibold">
          • Personalized <strong>ASTROLOGY SERVICES</strong> •
        </h1>
        <div className="main-product-store-home ">
          {astroservices.map((astroser, index) => (
            <Link href={astroser.link} key={index} className="free_store_pro-home sm:w-75 sm:h-55 xl:min-w-70 xl:h-60 min-w-40 sm:min-w-55 h-40" >
              <Image className="store-img-home"
                src={astroser.img} unoptimized
                height={120} width={120} loading="lazy" alt="Personalized services" />
              <div className="flex items-center justify-center absolute bottom-2 w-[100%] left-0">
                <h3 className="prblm-txt w-[90%] rounded-full border justify-self-center self-center  place-self-center text-xs sm:text-sm lg:text-base ">
                  {astroser.name}
                </h3>
              </div>
            </Link>
          ))};
        </div>
      </div>
    </section>
  )
};