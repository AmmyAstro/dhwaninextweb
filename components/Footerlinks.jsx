"use client";

import Image from "next/image";
import { RiArrowRightSLine } from "react-icons/ri";

export default function Footerlinks() {
  const footlink = [
    { id: 1, ulname: "Horoscope 2025", link: "/homepage/inHoroscope" },
    { id: 2, ulname: "Today's Horoscope", link: "/homepage/inHoroscope" },
    { id: 3, ulname: "Today's Love Horoscope", link: "/homepage/inHoroscope" },
    { id: 4, ulname: "Yesterday's Horoscope", link: "/homepage/yesterlink" },
    { id: 5, ulname: "Tomorrow's Horoscope", link: "/homepage/tomrolink" },
    { id: 6, ulname: "Weekly Horoscope", link: "/homepage/inHoroscope" },
    { id: 7, ulname: "Monthly Horoscope", link: "/homepage/inHoroscope" },
    { id: 8, ulname: "Yearly Horoscope", link: "/homepage/inHoroscope" },
  ];
  const implink = [
    { id: 1, ulname: "Chat with Astrologer", link: "/homepage/chatAstro" },
    { id: 2, ulname: "Talk To Astrologer", link: "/homepage/callAstro" },
    { id: 3, ulname: "Dhwani Shop", link: "https://shop.dhwaniastro.com/" },
    { id: 4, ulname: "Kundali", link: "/homepage/inKundli" },
    { id: 5, ulname: "Numerology", link: "/homepage/numerohome" },
    { id: 6, ulname: "Match Making", link: "/homephomepageage/mm" },
    { id: 7, ulname: "Blogs", link: "/homepage/blogComp" },
    { id: 8, ulname: "Live Session", link: "/homepage/" },
    { id: 10, ulname: "Panchang", link: "/homepage/panchangmain" },
  ];
  const othrlinks = [
    { id: 1, ulname: "Love Calculator", link: "/homepage/doubleform", slug: "lovecal" },
    { id: 2, ulname: "Friendship Calculator", link: "/homepage/doubleform", slug: "friend" },
    { id: 3, ulname: "Numerology Calculator", link: "/homepage/singleform", slug: "numero" },
    { id: 4, ulname: "Moon Sign Calculator", link: "/homepage/singleform", slug: "moonsign" },
    { id: 5, ulname: "Nakshatra Calculator", link: "/homepage/singleform", slug: "nakshatra" },
    { id: 6, ulname: "Zodiac Compatibility", link: "/homepage/singleform", slug: "zodiaccal" },
    { id: 7, ulname: "Kundali Milan", link: "/homepage/inKundli" },
    { id: 8, ulname: "Tarot Reading", link: "/homepage/tarotmain" },
  ];
  return (
    <footer>
      <section className="footer-new bg-gradient-to-r from-purple-900 to-purple-900 footer-mb">
        <div className="container footer-cont">
          <div className="flex flex-wrap items-start justify-around ds-imp-links">
            <div className="flex flex-col items-center w-1/2 horo-links sm:w-1/4">
              <h5 className="text-base underline ab-po-h underline-offset-4">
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

            <div className="flex flex-col items-center w-1/2 imp-links sm:w-1/4">
              <h5 className="text-base underline ab-po-h underline-offset-4">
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

            <div className="flex flex-col items-center w-1/2 imp-links sm:w-1/4">
              <h5 className="text-base underline ab-po-h underline-offset-4">
                Other Links
              </h5>

              <ul className="footer_head">
                {othrlinks.map((otlin) => (
                  <li key={otlin.id} className="flex items-center gap-0.5">
                    <RiArrowRightSLine className="text-yellow-400 " />
                    <a href={otlin.slug ? `${otlin.link}?slug=${otlin.slug}` : otlin.link}
                      className="text-xs sm:text-sm lg:text-base"

                    >
                      {otlin.ulname}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-center w-1/2 imp-links sm:w-1/4">
              <h5 className="text-base underline ab-po-h underline-offset-4">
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
                  <a href="/homepage/disclaimer"  className="text-xs sm:text-sm lg:text-base">
                    Disclaimer
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-start justify-around px-2 foot-con-trst">
            <div className="flex flex-col items-center w-1/2 contact_list sm:w-1/4">
              <h5 className="text-base underline ab-po-h underline-offset-4">
                Contact Us
              </h5>
              <ul className="footer_head">
                <li className="flex items-center gap-0.5">
                  <a href="#" className="text-xs sm:text-sm lg:text-base">
                    908, 9th Floor, Mercantile
                    <br />
                    House, KG Marg, New Delhi
                  </a>
                </li>
                <li>
                  <a href="mailto:support@dhwaniastro.com" className="text-xs sm:text-sm lg:text-base">
                    support@dhwaniastro.com
                  </a>
                </li>
                <li>
                  <a href="tel:916366526901" className="text-xs sm:text-sm lg:text-base">+91 6366526901</a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-center content-start w-1/2 ab-pr-po sm:w-1/4 text-end">
              <h5 className="text-base underline ab-po-h underline-offset-4">
                Business Information
              </h5>

              <ul className="flex flex-col items-start footer_head">
                <li className="flex items-center gap-0.5">
                  <RiArrowRightSLine className="text-yellow-400 " />
                  <a href="/homepage/aboutp" className="text-xs sm:text-sm lg:text-base">About Us </a>
                </li>
                <li className="flex items-center gap-0.5">
                  <RiArrowRightSLine className="text-yellow-400 " />
                  <a href="/homepage/privacyp" className="text-xs sm:text-sm lg:text-base">Privacy Policy </a>
                </li>
                <li className="flex items-center gap-0.5">
                  <RiArrowRightSLine className="text-yellow-400 " />
                  <a href="/homepage/refundp" className="text-xs sm:text-sm lg:text-base">Refund Policy </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-center w-1/2 footer-trust sm:w-1/4">
              <h5 className="text-base underline ab-po-h underline-offset-4">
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

            <div className="flex flex-col items-center justify-start w-1/2 gap-2 app-down sm:w-1/4">
              <h5 className="text-base underline ab-po-h underline-offset-4">
                Get It On Your Device
              </h5>

             <div className="flex flex-col gap-5 bg-white p-4 rounded-xl shadow-purple-700 inset-ring-purple-700 inset-shadow-sm inset-shadow-purple-700">
               <a
                href="https://play.google.com/store/apps/details?id=com.DhwaniAstro.app"
                target="_blank" >
                <Image
                  className="dwonload-img"
                  src="/ds-img/and-n.png"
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
    </footer>
  );
}
