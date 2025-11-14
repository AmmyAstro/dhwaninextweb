"use client";

import Image from "next/image";
import Link from "next/link";
// import styles from "./NavBar.module.css"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  FaCalendarAlt, FaEye,
} from "react-icons/fa";
import { useLanguage } from "@/app/context/LangContext";

import { Navigation, Pagination, Autoplay } from "swiper/modules";
import CustomButton from "./Custom/CustomButton";
import useScrollZoom from "@/app/Hooks/scrollZoom";

export default function Blogsection() {
  const { messages: t } = useLanguage();
  useScrollZoom(".head-wrap");
  const blogcardarray = [
    {
      id: 1,
      src: "/ds-img/onman.webp",
      ulname: "Ganesh Chaturthi 2024: Powerful Remedies to Remove Obstacles ",
      dat: "September 5, 2024",
      vw: "666",
    },
    {
      id: 2,
      src: "/ds-img/ganc.webp",
      ulname: "Ganesh Chaturthi 2024: Powerful Remedies to Remove Obstacles ",
      dat: "September 5, 2024",
      vw: "1232",
    },
    {
      id: 3,
      src: "/ds-img/dhg.webp",
      ulname: "Ganesh Chaturthi 2024: Powerful Remedies to Remove Obstacles ",
      dat: "September 5, 2024",
      vw: "8732",
    },
    {
      id: 4,
      src: "/ds-img/onman.webp",
      ulname: "Ganesh Chaturthi 2024: Powerful Remedies to Remove Obstacles ",
      dat: "September 5, 2024",
      vw: "12372",
    },
    {
      id: 5,
      src: "/ds-img/dhg.webp",
      ulname: "Ganesh Chaturthi 2024: Powerful Remedies to Remove Obstacles ",
      dat: "September 5, 2024",
      vw: "2",
    },
  ];

  return (
    <section className="flex flex-col gap-4 w-full items-center self-center sm:max-w-7xl sm:my-4 p-3 ">
      <div className="py-3 flex flex-col gap-2">
        <h1 dangerouslySetInnerHTML={{ __html: t?.hblog?.head || "Latest Blogs" }} className="relative head-wrap text-[#2f1254] text-md sm:text-xl lg:text-2xl text-center font-semibold" />


        <span className="relative head-wrap text-[#2f1254] text-xs sm:text-sm text-center  ">{t?.hblog?.tag || "Tag line"}</span>

      </div>
      <div className="slider-astrocard-home  w-full relative">
        {/* Custom Navigation Buttons */}
        <div className="absolute top-[59%] sm:left-[-5px] -left-2 lg:left-[-50px] transform -translate-y-1/2 z-10">
          <button aria-label="Previous Blog" className="swiper-button-prev-blg">‹</button>
        </div>
        <div className="absolute top-[59%] sm:right-[-5px] -right-2 lg:right-[-50px] transform -translate-y-1/2 z-10">
          <button aria-label="Next Blog" className="swiper-button-next-blg">›</button>
        </div>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={2}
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
              slidesPerView: 3,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
        >
          {blogcardarray.map((blgsec) => (
            <SwiperSlide key={blgsec.id} style={{ width: "100%" }}>
              <Link href="#" className="head-wrap">
                <div className="blog-bx rounded-2xl flex flex-col w-[90%] mx-auto">
                  <Image
                    src={blgsec.src}
                    className="bl-im rounded-2xl"
                    width={40}
                    height={40}
                    alt="blog image"
                    loading="lazy"
                    unoptimized
                  />

                  <div className="bl-con px-2  flex flex-col  justify-between">
                    <div href="#" className="text-decoration-none">
                      <h6 className="bl-h line-clamp-2">{blgsec.ulname}</h6>
                    </div>
                    <div className="bldate gap-2 py-1  items-center justify-between ">
                      <span className="bldat1 gap-1 flex items-center flex-col xl:flex-row">
                        <span className="bl-d-t flex items-center text-[#000]">
                          <FaCalendarAlt />&nbsp;
                          {blgsec.dat}
                        </span>
                        <span className="bl-d-c text-[#000]">
                          •&nbsp;&nbsp;Posted By DhwaniAstro{" "}
                        </span>
                      </span>
                    </div>
                    <CustomButton
                      aria-label="Read Blog"
                      variant={"purple"} className="text-xs w-fit px-5 rounded-full place-self-center hover:scale-102">Read Blog</CustomButton>
                  </div>

                  <div className="review_upper_image">
                    <FaEye />
                    <span>
                      &nbsp;{blgsec.vw}&nbsp;
                    </span>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}

        </Swiper>
      </div>
    </section>
  );
}
