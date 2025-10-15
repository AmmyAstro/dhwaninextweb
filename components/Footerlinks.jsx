"use client";

import Image from "next/image";
import { RiArrowRightSLine } from "react-icons/ri";
import { IoLocationSharp } from "react-icons/io5";
import { IoIosMail, IoIosCall } from "react-icons/io";
import Link from "next/link";
import { useLanguage } from "../app/context/LangContext";

export default function Footerlinks() {
  const { messages: t } = useLanguage();
  const footlink = [
    { id: 1, ulname: `${t.footer.horo1}`, link: "/inHoroscope" },
    { id: 2, ulname: `${t.footer.horo2}`, link: "/inHoroscope#zodiac" },
    { id: 3, ulname: `${t.footer.horo3}`, link: "/inHoroscope#zodiac" },

  ];
  const implink = [
    { id: 1, ulname: `${t.footer.li1}`, link: "/chatAstro" },
    { id: 2, ulname: `${t.footer.li2}`, link: "/callAstro" },
    { id: 3, ulname: `${t.footer.li3}`, link: "https://shop.dhwaniastro.com/" },
    { id: 4, ulname: `${t.footer.li4}`, link: "/inKundli" },
    { id: 5, ulname: `${t.footer.li5}`, link: "/numerohome" },
    { id: 6, ulname: `${t.footer.li6}`, link: "/blogComp" },
    { id: 7, ulname: `${t.footer.li7}`, link: "/" },
    { id: 8, ulname: `${t.footer.li8}`, link: "/panchangmain" },
  ];
  const problink = [
    { id: 1, ulname: `${t.footer.p1}`, link: "/problemLove" },
    { id: 2, ulname: `${t.footer.p2}`, link: "/jobprob" },
    { id: 3, ulname: `${t.footer.p3}`, link: "/moneyprob" },
    { id: 4, ulname: `${t.footer.p4}`, link: "/health" },
    { id: 5, ulname: `${t.footer.p5}`, link: "/pregnancy" },
    { id: 6, ulname: `${t.footer.p6}`, link: "/education" },
    { id: 7, ulname: `${t.footer.p7}`, link: "/marriage" },
  ];

  return (
    <footer>
      <section className="footer-new flex flex-col items-center bg-gradient-to-r from-purple-900 to-purple-900 footer-mb pt-3">
        <div className="flex flex-col items-center place-self-center self-center gap-1">
          <Image
            src={"/ds-img/logo.webp"}
            unoptimized
            width={100}
            height={100}
            className=""
            alt="footer logo image"
          />
          <span dangerouslySetInnerHTML={{__html:t?.footer?.main || "Unlock your destiny with Dhwani Astro"}} className="font-serif italic font-semibold tracking-wide text-yellow-500"></span>
        </div>
        <div className="w-[90%] flex flex-col place-self-center self-center justify-center footer-cont gap-4">
          <div className="flex flex-wrap items-start justify-around ds-imp-links">


            <div className="flex flex-col items-start w-1/2 imp-links sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  {t?.footer?.section1 || "Important Links"}
                </h5>

                <ul className="footer_head">
                  {implink.map((impli) => (
                    <li key={impli.id} className="flex items-center gap-0.5">
                      <RiArrowRightSLine className="text-yellow-400 " />
                      <Link
                        href={impli.link}
                        className="text-xs sm:text-sm lg:text-base"
                      >
                        {impli.ulname}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-start w-1/2 imp-links sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  {t?.footer?.link2 || "Problem Links"}
                </h5>

                <ul className="footer_head">
                  {problink.map((otlin) => (
                    <li key={otlin.id} className="flex items-center gap-0.5">
                      <RiArrowRightSLine className="text-yellow-400 " />
                      <Link href={otlin.slug ? `${otlin.link}?slug=${otlin.slug}` : otlin.link}
                        className="text-xs sm:text-sm lg:text-base">
                        {otlin.ulname}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-start w-1/2 horo-links my-2 sm:my-0 sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  {t?.footer?.link3 || "Horoscope Links"}
                </h5>

                <ul className="text-sm foot-horo-link ">
                  {footlink.map((flink) => (
                    <li key={flink.id} className="flex items-center gap-0.5 text-sm">
                      <RiArrowRightSLine className="text-yellow-400 " />
                      <Link
                        href={flink.link}
                        className="text-xs sm:text-sm lg:text-base"
                      >
                        {flink.ulname}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-start w-1/2 imp-links my-2 sm:my-0  sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  {t?.footer?.link4 || "Dhwani Astro Links"}
                </h5>
                <ul className="footer_head">
                  <li className="text-xs ft_a sm:text-sm lg:text-base">
                    <Link href="#">
                      <b>{t?.footer?.astro1 || "Astrologer"}</b>
                    </Link>
                  </li>
                  <li className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <Link
                      href="{{ route('signin') }}"
                      className="text-xs sm:text-sm lg:text-base">
                      {t?.footer?.astro2 || "Astrologer Login"}
                    </Link>
                  </li>
                  <li className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <Link href="#" target="_blank" className="text-xs sm:text-sm lg:text-base">
                      {t?.footer?.astro3 || "Astrologer Registration"}
                    </Link>
                  </li>

                  <li className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <Link href="/disclaimer" className="text-xs sm:text-sm lg:text-base">
                      {t?.footer?.astro4 || "Disclaimer"}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-start justify-around px-2 foot-con-trst">
            <div className="flex flex-col items-start w-1/2 contact_list sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  {t?.footer?.contact || "Contact Us"}
                </h5>
                <ul className="footer_head">
                  <li className="flex items-start gap-1">   <IoLocationSharp className="pt-1 text-xl" />
                    <span dangerouslySetInnerHTML={{__html:t?.footer?.add || "908, 9th Floor, Mercantile <br /> House, KG Marg, New Delhi"}} className="text-xs sm:text-sm lg:text-base">
                    
                    </span>
                  </li>
                  <li className="flex items-center gap-1">  <IoIosMail />
                    <span href="mailto:support@dhwaniastro.com" className="text-xs sm:text-sm lg:text-base">
                      support@dhwaniastro.com
                    </span>
                  </li>
                  <li className="flex items-center gap-1"> <IoIosCall />
                    <span href="tel:916366526901" className="text-xs sm:text-sm lg:text-base"> +91 6366526901</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-start content-start w-1/2 ab-pr-po sm:w-1/4 text-end">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                 {t?.footer?.business || "About & Policies"}
                </h5>

                <ul className="flex flex-col items-start footer_head">
                  <li className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <a href="/aboutp" className="text-xs sm:text-sm lg:text-base">{t?.footer?.about || "About Us"}</a>
                  </li>
                  <li className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <a href="/privacyp" className="text-xs sm:text-sm lg:text-base">{t?.footer?.privacy || "Privacy Policy"}</a>
                  </li>
                  <li className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <a href="/refundp" className="text-xs sm:text-sm lg:text-base">{t?.footer?.refund || "Refund Policy"}</a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-start w-1/2 my-2 sm:my-0 footer-trust sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  {t?.footer?.why || "Trust & Safety"}
                </h5>

                <ul className="flex flex-col fot_link">
                  <li className="foot-li sm:px-[5px]">
                    <div href="#" className="flex items-center gap-1">
                      <Image className="w-5 h-5 sm:w-6 sm:h-6"
                        src="/ds-img/Privacy.webp"
                        alt="logo image"
                        loading="lazy" height={120}
                        width={120}
                      />
                      <span className="flex items-center foot-trst-spn">
                        <h5 dangerouslySetInnerHTML={{__html:t?.footer?.w1 || "100%"}} className="text-xs foot-h-sp sm:text-xs lg:text-sm"/>
                      </span>
                    </div>
                  </li>

                  <li className="foot-li sm:px-[5px]">
                    <div href="#" className="flex items-center gap-1">
                      <Image className="w-5 h-5 sm:w-6 sm:h-5"
                        src="/ds-img/verifide-icon.webp"
                        alt="logo image"
                        loading="lazy" height={120}
                        width={120}
                      />
                      <span className="flex items-center foot-trst-spn">
                        <h5 dangerouslySetInnerHTML={{__html:t?.footer?.w2 || "100%"}} className="text-xs foot-h-sp sm:text-xs lg:text-sm"/>
                      </span>
                    </div>
                  </li>

                  <li className="foot-li sm:px-[5px]">
                    <div href="#" className="flex items-center gap-1">
                      <Image className="w-5 h-5 sm:w-6 sm:h-6"
                        src="/ds-img/foot-sure-img.webp"
                        alt="logo image"
                        loading="lazy" height={120}
                        width={120}
                      />
                      <span className="flex items-center foot-trst-spn">
                        <h5 dangerouslySetInnerHTML={{__html:t?.footer?.w3 || "100%"}} className="text-xs foot-h-sp sm:text-xs lg:text-sm"/>
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-start justify-start w-1/2 my-2 sm:my-0 gap-2 app-down sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5  className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                {t?.footer?.dwn || "Download App"}
                </h5>

                <div className="flex flex-col gap-3  items-center justify-center ">
                  <Link
                    href="https://play.google.com/store/apps/details?id=com.DhwaniAstro.app"
                    target="_blank" >
                    <Image
                      className="dwonloadd-img"
                      src="/ds-img/gply.png"
                      alt="Play store"
                      loading="lazy"
                      height={120}
                      width={120}
                    />
                  </Link>

                  <Link
                    href="https://apps.apple.com/in/app/dhwaniastro/id6467093479"
                    target="_blank" >
                    <Image
                      className="dwonload-img"
                      src="/ds-img/apd.webp"
                      alt="Apple Store"
                      loading="lazy"
                      height={120}
                      width={120}
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="foot-down-app" id="foot-down-app">
        <div className="download-app">
          <div className="flex items-center justify-between dwn-app-img">
            <Image
              className="dwn-app-image"
              src="/ds-img/logo.webp"
              loading="lazy"
              height={120}
              width={120}
              alt="logo-2 image"
            />
            <span className="dwn-span">
              Unlock more features by downloading the Dhwani Astro app today!
            </span>
            <div className="dwn-btn-open">
              <button className="open-btn">App</button>
            </div>
            <span className="dwn-icon">
              <i className="text-white fa-regular fa-circle-xmark"></i>
            </span>
          </div>
        </div>
      </div>
    </footer >
  );
}
