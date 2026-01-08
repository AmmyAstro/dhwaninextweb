"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useLanguage } from "@/app/context/LangContext";
import useScrollZoom from "@/Hooks/scrollZoom";

const ProblembaseSwiper = dynamic(
  () => import("./Custom/ProblembaseSwiper.client"),
  { ssr: false }
);

export default function Problembase() {
  useScrollZoom(".head-wrap, .prob-wrap");
  const { messages: t } = useLanguage();

  const [showSwiper, setShowSwiper] = useState(false);

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      requestIdleCallback(() => setShowSwiper(true));
    } else {
      setTimeout(() => setShowSwiper(true), 300);
    }
  }, []);

  const chathorobox = [
    {
      id: 7,
      src: "/prblm/marriage.webp",
      alt: "Marriage",
      ulname: t.problem.prob7 || "Marriage",
      href: "/marriage",
    },
    {
      id: 6,
      src: "/prblm/educat.webp",
      alt: "Education",
      ulname: t.problem.prob6 || "Education",
      href: "/education",
    },
    {
      id: 1,
      src: "/ds-img/love1.webp",
      alt: "Love",
      ulname: t.problem.prob1 || "Love",
      href: "/problemLove",
    },
    {
      id: 2,
      src: "/ds-img/jobb.webp",
      alt: "Job",
      ulname: t.problem.prob2 || "Job",
      href: "/jobprob",
    },
    {
      id: 3,
      src: "/prblm/moneyy.webp",
      alt: "Money & Fame",
      ulname: t.problem.prob3 || "Money & Fame",
      href: "/moneyprob",
    },
    {
      id: 4,
      src: "/prblm/healthpr.webp",
      alt: "Health",
      ulname: t.problem.prob4 || "Health",
      href: "/health",
    },
    {
      id: 5,
      src: "/prblm/pregg.jpeg",
      alt: "Pregnancy",
      ulname: t.problem.prob5 || "Pregnancy",
      href: "/pregnancy",
    },
  ];

  return (
    <section>
      <section className="relative w-full mx-auto py-5 sm:py-10 px-4">
        {/* background image (unchanged) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <Image
              src="/ds-img/ZODIAC-CONSTELL.webp"
              alt="Background"
              fill
              className="object-cover opacity-30"
            />
          </div>
        </div>

        <div className="service-horocope flex flex-col items-center justify-center">
          <div className="healing_service_new self-center sm:max-w-7xl w-full p-1">
            <div className="head-wrap">
              <h1
                dangerouslySetInnerHTML={{
                  __html:
                    t?.problem?.heading ||
                    "Get expert astrological guidance to overcome your problems & challenges",
                }}
                className="text-[#2f1254] text-md sm:text-xl lg:text-2xl pb-3 text-center font-semibold"
              />
            </div>

            {/* 🔒 HEIGHT RESERVED (KEY FIX FOR CLS) */}
            <div className="problem-base-card py-2.5">
              <div className="relative w-full h-[180px] sm:h-[220px] lg:h-[260px]">
                {!showSwiper && (
                  <div className="w-full h-full bg-gray-100 rounded-xl" />
                )}

                {showSwiper && (
                  <ProblembaseSwiper chathorobox={chathorobox} />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
