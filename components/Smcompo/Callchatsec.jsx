"use client"; // Required for interactive UI in Next.js 13+
import Link from "next/link";


import CustomButton from "../Custom/CustomButton";
import useScrollZoom from "@/app/Hooks/scrollZoom";
import { useLanguage } from "@/app/context/LangContext";
import dynamic from "next/dynamic";


const loadio = (name) =>
  dynamic(() => import("react-icons/io").then((mod) => mod[name]));
const loadioo = (name) =>
  dynamic(() => import("react-icons/io5").then((mod) => mod[name]));
const IoCall = loadioo("IoCall");
const IoIosChatbubbles = loadio("IoIosChatbubbles");
export default function Callchatsec() {
  const {messages:t}= useLanguage();
  useScrollZoom(".head-wrap");
  return (
    <div className="head-wrap call-chat-nw w-full rounded-lg p-3 flex flex-col gap-5 py-5 my-3">
      <div className="cc-top-con">
        <h3 className=" text-center text-black text-sm sm:text-base">
          {t?.comfree?.cach || "Connect with an Astrologer on Call or Chat for more personalised"}
          <br /> <span className="text-rose-600">{t?.comfree?.red ||"detailed predictions"}.</span>
        </h3>
      </div>
      <div className="flex items-center justify-center gap-5">
        <Link href="/chat-with-astrologer" className="head-wrap">
          <CustomButton aria-label="Chat With Astrologers" type="button" variant={"red"} className="" >  <IoIosChatbubbles className="text-xl hidden text-rose-600 md:block" />
            <span className="text-xs text-rose-600"> {t?.comfree?.btn1 || "Chat With Astrologers"}</span></CustomButton></Link>

        <Link href="/talk-to-astrologer" className="head-wrap">
          <CustomButton aria-label="Talk To Astrologers" type="button" variant={"red"} className="" >  <IoCall className="text-xl hidden text-rose-600 md:block" />
            <span className="text-xs text-rose-600"> {t?.comfree?.btn2 || "Talk To Astrologers"}</span></CustomButton>
        </Link>
      </div>
    </div>
  );
}
