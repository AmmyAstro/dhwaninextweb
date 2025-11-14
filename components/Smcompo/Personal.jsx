"use client"; // Required for interactive UI in Next.js 13+
import Link from "next/link";
import { IoCall, IoMail } from "react-icons/io5";
import CustomButton from "../Custom/CustomButton";
import useScrollZoom from "@/app/Hooks/scrollZoom";

export default function Personal() {
  useScrollZoom(".head-wrap");
  return (
    <div className=" call-chat-nw head-wrap w-full rounded-lg p-3 flex flex-col gap-3 py-5">
      <div className="cc-top-con">
        <h3 className=" text-center text-red-400 text-base md:text-xl ">
          Get Personalized Horoscope & Predictions 2025
        </h3>
      </div>
      <div className="text-[#000] text-xs md:text-sm">We all are curious to know our personalized
        horoscope or future in order to calculate the favorable and unfavorable times of our life.
        Chirag Daruwalla is the best way to find answers to the mystery called the year 2024. Our team will
        give you a glimpse of your life in the year 2024.</div>
      <div className="flex items-center justify-center gap-5">
        <Link href={"/homepage/talkto"}>    <CustomButton aria-label="Email Now" variant={"red"} type="button" className="neumorphism cursor-pointer
     flex items-center gap-2 px-7 md:px-10 md:py-3 py-2 rounded-full border-1 border-rose-600 text-rose-600 hover:scale-105">
          <IoMail className="text-xl hidden md:block" />
          <span className="text-xs text-rose-600">Email Now</span>
        </CustomButton></Link>

        <Link href={"/homepage/navbarcomp"}>
          <CustomButton  aria-label="Call Now" variant={"red"} type="button" className="neumorphism cursor-pointer 
   flex items-center gap-2 px-7 md:px-10 md:py-3 py-2 rounded-full border-1 border-rose-600 text-rose-600 hover:scale-105">

            <IoCall className="text-xl hidden md:block" />
            <span className="text-xs text-rose-600"> Call Now</span>
          </CustomButton></Link>
      </div>
    </div>
  );
}
