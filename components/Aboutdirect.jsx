"use client";

import useScrollZoom from "@/app/Hooks/scrollZoom";
import Image from "next/image";
import { useLanguage } from "../app/context/LangContext";

// ⭐ correct imports
import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";

export default function Aboutdirect() {
  useScrollZoom(".head-wrap");
  const { messages: t } = useLanguage();

  return (
    <div className="about-director-section py-5 px-4 max-w-7xl flex flex-col gap-4 items-center justify-center self-center">
      <h1 className="relative head-wrap text-[#2f1254] text-md sm:text-xl lg:text-2xl text-center font-semibold">
        <span dangerouslySetInnerHTML={{ __html: t?.about?.heading || "About Heading" }} />
      </h1>

      <div className="relative head-wrap py-3 px-0 items-center justify-center flex flex-col sm:flex-row sm:gap-6 gap-4 z-10">

        {/* ⭐ Lite YouTube embed */}
        <div className="founder-video-frame w-[350px] h-[280px] rounded-lg overflow-hidden">
          <LiteYouTubeEmbed
            id="Z1xtQkosANM"
            title="Founder Video"
            poster="hqdefault"
            noCookie={true}  // ⭐ forces youtube-nocookie mode
          />
        </div>

        <div className="director-box flex flex-col px-3 py-2 rounded-lg">
          <p className="text-[#2f1254] text-md sm:text-xl font-semibold">
            {t?.about?.tagline || "Our tagline here"}
          </p>

          <p className="text-sm text-[#000]">
            <span dangerouslySetInnerHTML={{ __html: t?.about?.paragraph || "About paragraph goes here." }} />
          </p>

          <div className="img-text-legacy flex items-center gap-5">
            <Image
              src="/ds-img/legacy.webp"
              className="w-14 h-15"
              width={56}
              height={60}
              alt="legacy image"
              unoptimized
              loading="lazy"
            />
            <span className="flex flex-col">
              <h4 className="text-[#2f1254] text-sm md:text-base font-semibold">
                {t?.about?.legacyTitle || "Legacy Title"}
              </h4>
              <span className="text-[#2f1254] text-sm sm:text-base">
                {t?.about?.legacySubtitle || "Legacy subtitle"}
              </span>
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
