'use client'
import { useState } from "react";
import { useZodiac } from "@/components/navbarcomp/Horoscope/Zodyester/Context/ZodiacContext";

// import Monthly from "@/components/navbarcomp/Horoscope/Zodyester/Monthly";
import Today from "@/components/navbarcomp/Horoscope/Zodyester/Today";
import Tomorrow from "@/components/navbarcomp/Horoscope/Zodyester/Tomorrow";
// import Weekly from "@/components/navbarcomp/Horoscope/Zodyester/Weekly";
// import Yearly from "@/components/navbarcomp/Horoscope/Zodyester/Yearly";
import Yesterday from "@/components/navbarcomp/Horoscope/Zodyester/Yesterday";
import useScrollZoom from "@/app/Hooks/scrollZoom";

const tabs = [
  { id: "yesterday", label: "Yesterday", component: <Yesterday /> },
  { id: "today", label: "Today", component: <Today /> },
  { id: "tomorrow", label: "Tomorrow", component: <Tomorrow /> },  
  // { id: "monthly", label: "Monthly", component: <Monthly /> },
];

export default function Zodhoro() {
  useScrollZoom(".head-wrap")
  const [activeTab, setActiveTab] = useState("today");
  const { zodiac } = useZodiac();

  return (
    <section className="zodiac-main-box head-wrap">
      <h5 className="text-center md:text-2xl text-base text-[#000] font-semibold">
        {zodiac ? zodiac.charAt(0).toUpperCase() + zodiac.slice(1) : "Select Zodiac"}
      </h5>      <section className="zod-days w-[90%] m-5 justify-self-center">
        <div className="zodiac-days">
          <ul className="zodiac-days-ul rounded-2xl px-10 flex  flex-wrap gap-5">
            {tabs.map((tab) => (
              <li
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer lg:px-5 text-xs  px-2 py-2 md:text-base lg:py-2 rounded-full ${activeTab === tab.id ? "bg-purple-500 text-white" : " text-black"
                  }`}>
                {tab.label}
              </li>
            ))}
          </ul>
        </div>


        <div className="zod-det-down mt-4">
          {tabs.find((tab) => tab.id === activeTab)?.component}
        </div>
      </section>
    </section>
  );
} 
