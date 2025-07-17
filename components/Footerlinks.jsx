"use client";

import Image from "next/image";
import { RiArrowRightSLine } from "react-icons/ri";
import { IoLocationSharp } from "react-icons/io5";
import { IoIosMail , IoIosCall  } from "react-icons/io";

export default function Footerlinks() {
  const footlink = [
    { id: 1, ulname: "Horoscope 2025", link: "/inHoroscope" },
    { id: 2, ulname: "Today's Horoscope", link: "/todaylink" },
    { id: 4, ulname: "Yesterday's Horoscope", link: "/yesterlink" },
    { id: 5, ulname: "Tomorrow's Horoscope", link: "/tomrolink" },
    { id: 7, ulname: "Monthly Horoscope", link: "/monthlylink" },
  ];
  const implink = [
    { id: 1, ulname: "Chat with Astrologer", link: "/chatAstro" },
    { id: 2, ulname: "Talk To Astrologer", link: "/callAstro" },
    { id: 3, ulname: "Dhwani Shop", link: "https://shop.dhwaniastro.com/" },
    { id: 4, ulname: "Kundali", link: "/inKundli" },
    { id: 5, ulname: "Numerology", link: "/numerohome" },
    { id: 6, ulname: "Match Making", link: "/mm" },
    { id: 7, ulname: "Blogs", link: "/blogComp" },
    { id: 8, ulname: "Live Session", link: "/" },
    { id: 10, ulname: "Panchang", link: "/panchangmain" },
  ];
  const othrlinks = [
    { id: 1, ulname: "Love Calculator", link: "/doubleform", slug: "lovecal" },
    { id: 2, ulname: "Friendship Calculator", link: "/doubleform", slug: "friend" },
    { id: 3, ulname: "Numerology Calculator", link: "/singleform", slug: "numero" },
    { id: 4, ulname: "Moon Sign Calculator", link: "/singleform", slug: "moonsign" },
    { id: 5, ulname: "Nakshatra Calculator", link: "/singleform", slug: "nakshatra" },
    { id: 6, ulname: "Zodiac Compatibility", link: "/singleform", slug: "zodiaccal" },
    { id: 7, ulname: "Kundali Milan", link: "/inKundli" },
    { id: 8, ulname: "Tarot Reading", link: "/tarotmain" },
  ];
  return (
    <footer>
      <section className="footer-new bg-gradient-to-r from-purple-900 to-purple-900 footer-mb">
        <div className="container footer-cont">
          <div className="flex flex-wrap items-start justify-around ds-imp-links">


            <div className="flex flex-col items-center w-1/2 imp-links sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  Important Links
                </h5>

                <ul className="footer_head">
                  {implink.map((impli) => (
                    <li key={impli.id} className="flex items-center gap-0.5">
                      <RiArrowRightSLine className="text-yellow-400 " />
                      <a
                        href={impli.link}
                        className="text-xs sm:text-sm lg:text-base"
                      >
                        {impli.ulname}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-center w-1/2 imp-links sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  Other Links
                </h5>

                <ul className="footer_head">
                  {othrlinks.map((otlin) => (
                    <li key={otlin.id} className="flex items-center gap-0.5">
                      <RiArrowRightSLine className="text-yellow-400 " />
                      <a href={otlin.slug ? `${otlin.link}?slug=${otlin.slug}` : otlin.link}
                        className="text-xs sm:text-sm lg:text-base">
                          {otlin.ulname}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-center w-1/2 horo-links my-2 sm:my-0 sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  Horoscope Links
                </h5>

                <ul className="text-sm foot-horo-link ">
                  {footlink.map((flink) => (
                    <li key={flink.id} className="flex items-center gap-0.5 text-sm">
                      <RiArrowRightSLine className="text-yellow-400 " />
                      <a
                        href={flink.link}
                        className="text-xs sm:text-sm lg:text-base"
                      >
                        {flink.ulname}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-center w-1/2 imp-links my-2 sm:my-0  sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  Dhwani Astro Links
                </h5>
                <ul className="footer_head">
                  <li className="text-xs ft_a sm:text-sm lg:text-base">
                    <a href="#">
                      <b>Astrologer</b>
                    </a>
                  </li>
                  <li className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <a
                      href="{{ route('signin') }}"
                      className="text-xs sm:text-sm lg:text-base">
                      Astrologer Login
                    </a>
                  </li>
                  <li className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <a href="#" target="_blank" className="text-xs sm:text-sm lg:text-base">
                      Astrologers Registration
                    </a>
                  </li>

                  <li className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <a href="/disclaimer" className="text-xs sm:text-sm lg:text-base">
                      Disclaimer
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-start justify-around px-2 foot-con-trst">
            <div className="flex flex-col items-center w-1/2 contact_list sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  Contact Us
                </h5>
                <ul className="footer_head">
                  <li className="flex items-start gap-1">   <IoLocationSharp className="pt-1 text-xl"/>
                    <a href="#" className="text-xs sm:text-sm lg:text-base">
                    908, 9th Floor, Mercantile
                      <br />
                      House, KG Marg, New Delhi
                    </a>
                  </li>
                  <li className="flex items-center gap-1">  <IoIosMail />
                    <a href="mailto:support@dhwaniastro.com" className="text-xs sm:text-sm lg:text-base">
                    support@dhwaniastro.com
                    </a>
                  </li>
                  <li  className="flex items-center gap-1"> <IoIosCall />
                    <a href="tel:916366526901" className="text-xs sm:text-sm lg:text-base"> +91 6366526901</a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-center content-start w-1/2 ab-pr-po sm:w-1/4 text-end">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  Business Information
                </h5>

                <ul className="flex flex-col items-start footer_head">
                  <li className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <a href="/aboutp" className="text-xs sm:text-sm lg:text-base">About Us </a>
                  </li>
                  <li className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <a href="/privacyp" className="text-xs sm:text-sm lg:text-base">Privacy Policy </a>
                  </li>
                  <li className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <a href="/refundp" className="text-xs sm:text-sm lg:text-base">Refund Policy </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-center w-1/2 my-2 sm:my-0 footer-trust sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  Why We’re Trusted
                </h5>

                <ul className="flex flex-col fot_link">
                  <li className="foot-li sm:px-[5px]">
                    <div href="#" className="flex items-center gap-1">
                      <img className="w-5 h-5 sm:w-6 sm:h-6"
                        src="/ds-img/Privacy.webp"
                        alt="logo image"
                        loading="lazy"
                      />
                      <span className="flex items-center foot-trst-spn">
                        <h5 className="text-xs foot-h-sp sm:text-xs lg:text-sm">Private & <strong>Confidential</strong></h5>
                      </span>
                    </div>
                  </li>

                  <li className="foot-li sm:px-[5px]">
                    <div href="#" className="flex items-center gap-1">
                      <img className="w-5 h-5 sm:w-6 sm:h-5"
                        src="/ds-img/verifide-icon.webp"
                        alt="logo image"
                        loading="lazy"
                      />
                      <span className="flex items-center foot-trst-spn">
                        <h5 className="text-xs foot-h-sp sm:text-xs lg:text-sm">Verified Expert <strong>Astrologer</strong></h5>
                      </span>
                    </div>
                  </li>

                  <li className="foot-li sm:px-[5px]">
                    <div href="#" className="flex items-center gap-1">
                      <img className="w-5 h-5 sm:w-6 sm:h-6"
                        src="/ds-img/foot-sure-img.webp"
                        alt="logo image"
                        loading="lazy"
                      />
                      <span className="flex items-center foot-trst-spn">
                        <h5 className="text-xs foot-h-sp sm:text-xs lg:text-sm">100% Secure <strong>Payments</strong></h5>
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-center justify-start w-1/2 my-2 sm:my-0 gap-2 app-down sm:w-1/4">
              <div className="flex flex-col items-start">
                <h5 className="text-sm sm:text-base underline ab-po-h underline-offset-4">
                  Get It On Your Device
                </h5>

                <div className="flex flex-col gap-3  items-center justify-center ">
                  <a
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
                  </a>

                  <a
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
                  </a>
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
