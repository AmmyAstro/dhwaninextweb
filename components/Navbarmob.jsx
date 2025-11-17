"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRightLong, FaClock } from "react-icons/fa6";
import { HiMiniBars3BottomLeft } from "react-icons/hi2";
import { FaTimes, FaChevronDown } from "react-icons/fa";
import useScrollZoom from "@/app/hooks/scrollZoom";
import { useLanguage } from "@/app/context/LangContext";
export default function Navbarmob() {
  useScrollZoom(".head-wrap")
  const { messages: t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isDhwaniOpen, setIsDhwaniOpen] = useState(false);
  const [isFreeOpen, setIsFreeOpen] = useState(false);

  const navbaritems = [
    { id: 1, src: "/ds-img/chatx.png", alt: "Chat", ulname: `${t.navbar.n1}`, href: "/chat-with-astrologer" },
    { id: 2, src: "/ds-img/telephonex.png", alt: "Talk", ulname: `${t.navbar.n2}`, href: "/talk-to-astrologer" },
    { id: 3, src: "/ds-img/calentop.png", alt: "Panchang", ulname: `${t.navbar.n3}`, href: "/panchang" },
    { id: 4, src: "/ds-img/muladharax.png", alt: "Protect", ulname: `${t.navbar.n4}`, href: "https://shop.dhwaniastro.com/collections/kavach" },
    { id: 5, src: "/prblm/healingnw.png", alt: "Heal", ulname: `${t.navbar.n5}`, href: "/inHealing" },
    // { id: 6, src: "/prblm/puja.png", alt: "Puja", ulname: "Online Puja", href: "/online-puja" },
    { id: 7, src: "/prblm/social-work.png", alt: "Dhwani", ulname: `${t.navbar.n6}`, href: "/dhServices" },
  ];

  const dhwaniStoreItems = [
    { id: 1, name: `${t.navbar.n7}`, src: "/ds-img/bracelet.png", href: "https://shop.dhwaniastro.com/collections/bracelets" },
    { id: 2, name: `${t.navbar.n8}`, src: "/ds-img/pendant.png", href: "https://shop.dhwaniastro.com/collections/pendants" },
    { id: 3, name: `${t.navbar.n9}`, src: "/ds-img/marriage.png", href: "https://shop.dhwaniastro.com/collections/crystal-rings" },
    { id: 4, name: `${t.navbar.n10}`, src: "/ds-img/compass.png", href: "https://shop.dhwaniastro.com/collections/vastu-1" },
    { id: 5, name: `${t.navbar.n11}`, src: "/ds-img/mala.png", href: "https://shop.dhwaniastro.com/collections/mala" },
  ];

  const freeServicesItems = [
    { id: 1, name: `${t.navbar.n12}`, src: "/ds-img/horoscope.webp", href: "/horoscope", slug: "" },
    { id: 2, name: `${t.navbar.n16}`, src: "/ds-img/panchang.webp", href: "/panchang", slug: "" },
    { id: 3, name: `${t.navbar.n14}`, src: "/ds-img/kundli.webp", href: "/inKundli", slug: "" },
    { id: 4, name: `${t.navbar.n15}`, src: "/ds-img/menu-match.webp", href: "/inKundli/getKundlipage/matchkundli", slug: "" },
    { id: 5, name: `${t.navbar.n13}`, src: "/ds-img/numerology.webp", href: "/formpage", slug: "numeroform" },
    { id: 6, name: `${t.navbar.n17}`, src: "/ds-img/panchang.webp", href: "/chaughadiya", slug: "" },

  ];
  const serdrop = [
    { id: 1, name: `${t.navbar.n12}`, src: "/ds-img/horoscope.webp", href: "/horoscope", slug: "" },
    { id: 2, name: `${t.navbar.n16}`, src: "/ds-img/panchang.webp", href: "/panchang", slug: "" },
    { id: 3, name: `${t.navbar.n14}`, src: "/ds-img/kundli.webp", href: "/inKundli", slug: "" },
    { id: 4, name: `${t.navbar.n15}`, src: "/ds-img/menu-match.webp", href: "/inKundli/getKundlipage/matchkundli", slug: "" },
    { id: 5, name: `${t.navbar.n13}`, src: "/ds-img/numerology.webp", href: "/formpage", slug: "numeroform" },
    { id: 6, name: `${t.navbar.n17}`, src: "/ds-img/panchang.webp", href: "/chaughadiya", slug: "" },

  ];



  return (
    <>
      <button aria-label="Open Menu" className="sm:hidden fixed top-3 left-3 z-50 text-white" onClick={() => setIsOpen(true)}>
        <HiMiniBars3BottomLeft size={25} />
      </button>

      <div className={`sm:hidden fixed inset-0 z-51 bg-[#00000076] bg-opacity-50 transition-opacity duration-300 ease-in-out ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
        <div className={`fixed flex flex-col gap-5 top-0 left-0 p-6 h-full w-[60%] sm:w-[50%] md:w-[40%]  bg-[#f5f5a8] shadow-lg transform ${isOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 ease-in-out z-50 overflow-y-auto`}>

          <div className="flex items-start justify-between">
            <div className="flex gap-3">
              <Image src={"/ds-img/user2.png"} width={40} height={40} alt="user image" />
              <span className="text-sm font-bold text-black">Hello User</span>
            </div>
            <button aria-label="Close Menu" className=" text-[#8334e4]" onClick={() => setIsOpen(false)}>
              <FaTimes size={20} />
            </button>
          </div>

          <ul className="flex flex-col items-start  space-y-5">
            {navbaritems.map((navit) => (
              <li key={navit.id} className="w-full">
                <Link href={navit.href} className="flex items-center space-x-3 text-lg text-[#2f1254] hover:text-[#8334e4]" onClick={() => setIsOpen(false)}>
                  <Image src={navit.src} width={20} height={20} alt={navit.alt} className="sm:w-15 sm:h-15" />
                  <span className="text-sm">{navit.ulname}</span>
                </Link>
              </li>
            ))}

            <li className="w-full">
              <button aria-label="Toggle Dhwani Store Menu"
                className="flex items-center justify-between w-full text-sm text-[#2f1254] hover:text-[#8334e4]"
                onClick={() => setIsDhwaniOpen(!isDhwaniOpen)}
              >
                <span className="flex items-center space-x-3">
                  <Image src="/prblm/store.png" width={20} height={20} alt="Dhwani Store" />
                  <span className="text-sm">Dhwani Store</span>
                </span>
                <FaChevronDown className={`transition-transform ${isDhwaniOpen ? "rotate-180" : ""}`} />
              </button>
              {isDhwaniOpen && (
                <ul className="pl-8 mt-2 space-y-2">
                  {dhwaniStoreItems.map((item) => (
                    <li key={item.id}>
                      <Link href={item.href} className="flex items-center space-x-3 text-[#2f1254] hover:text-[#8334e4]">
                        <Image src={item.src} width={20} height={20} alt={item.name} />
                        <span className="text-sm">{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li className="w-full">
              <button aria-label="Toggle Free Services Menu"
                className="flex items-center justify-between w-full text-sm text-[#2f1254] hover:text-[#8334e4]"
                onClick={() => setIsFreeOpen(!isFreeOpen)}
              >
                <span className="flex items-center space-x-3">
                  <Image src="/prblm/prize.png" width={20} height={20} alt="Free Services" />
                  <span className="text-sm">Free Services</span>
                </span>
                <FaChevronDown className={`transition-transform ${isFreeOpen ? "rotate-180" : ""}`} />
              </button>
              {isFreeOpen && (
                <ul className="pl-8 mt-2 space-y-2">
                  {freeServicesItems.map((item) => (
                    <li key={item.id}>
                      <Link href={{
                        pathname: item.href,
                        query: { slug: item.slug },
                      }} className="flex items-center space-x-3 text-[#2f1254] hover:text-[#8334e4]">
                        <Image src={item.src} width={20} height={20} alt={item.name} />
                        <span className="text-sm">{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
        </div>
      </div>

      {/* navbar color  */}
      {/* bg-[#f5f5a8] */}

      <nav className="hidden sm:block   bg-linear-to-r from-yellow-100 to-yellow-200 w-full transition-transform duration-300 ease-in-out">
        <ul className="flex items-center justify-evenly">
          {navbaritems.map((navit) => (
            <li key={navit.id} className="desk-nav-li hover:scale-108">
              <Link href={navit.href} className="flex flex-col head-wrap items-center gap-1">
                <Image className="img-head-nav sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-9 lg:h-9" src={navit.src} width={35} height={35} alt={navit.alt} />
                <span className="head-spn text-black text-xs sm:text-[10px] lg:text-[12px]">{navit.ulname}</span>
              </Link>
            </li>
          ))}
          <li className="drop-free-new desk-nav-li">
            <Link href="#" className="flex flex-col items-center gap-1 head-wrap ">
              <Image
                className="img-head-nav sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-9 lg:h-9"
                src="/prblm/store.png"
                width={35}
                height={35}
                loading="lazy"
                alt="navbar-image"
              />
              <span className="head-spn text-black text-xs sm:text-[10px] lg:text-[12px]">{t.navbar.n18}</span>
            </Link>
            <ul className="free-service-drop-n">
              <li>
                <Link href="https://shop.dhwaniastro.com/collections/bracelets" target="_" className="free-drp-a flex items-center ">
                  <Image
                    className="free-drp-img"
                    src="/ds-img/bracelet.png"
                    width={35}
                    height={35}
                    alt="free image"
                  />
                  <p className="free-ser-spn text-black text-xs"> {t.navbar.n7}</p>
                </Link>
              </li>
              <li>
                <Link href="https://shop.dhwaniastro.com/collections/pendants" target="_" className="free-drp-a flex items-center ">
                  <Image
                    className="free-drp-img"
                    src="/ds-img/pendant.png"
                    width={35}
                    height="35"
                    alt="free image"
                  />
                  <p className="free-ser-spn text-black text-xs"> {t.navbar.n8}</p>
                </Link>
              </li>
              <li>
                <Link href="https://shop.dhwaniastro.com/collections/crystal-rings" className="free-drp-a flex items-center ">
                  <Image
                    className="free-drp-img"
                    src="/ds-img/marriage.png"
                    width={35}
                    height={35}
                    alt="free image"
                  />
                  <p className="free-ser-spn text-black text-xs">{t.navbar.n9}</p>
                </Link>
              </li>
              <li>
                <Link href="https://shop.dhwaniastro.com/collections/vastu-1" target="_" className="free-drp-a flex items-center">
                  <Image
                    className="free-drp-img"
                    src="/ds-img/compass.png"
                    width={35}
                    height={35}
                    alt="free image"
                  />
                  <p className="free-ser-spn text-black text-xs">{t.navbar.n10}</p>
                </Link>
              </li>
              <li>
                <Link href="https://shop.dhwaniastro.com/collections/mala" target="_" className="free-drp-a flex items-center">
                  <Image
                    className="free-drp-img"
                    src="/ds-img/mala.png"
                    width={35}
                    height={35}
                    alt="free image"
                  />
                  <p className="free-ser-spn text-black text-xs">{t.navbar.n11}</p>
                </Link>
              </li>
              <li>
                <Link
                  href="https://shop.dhwaniastro.com/" target="_"
                  className="free-drp-a a-wh flex items-center px-4 text-black text-[14px] justify-center">
                  <FaArrowRightLong />
                  <span className="text-black text-xs">{t.navbar.n20}</span>
                </Link>
              </li>
            </ul>
          </li>



          <li className="drop-free-new desk-nav-li">
            <Link href="#" className="flex flex-col items-center gap-1 head-wrap">
              <Image
                className="img-head-nav  sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-9 lg:h-9"
                src="/prblm/prize.png"
                width={35}
                height={35}
                loading="lazy"
                alt="navbar-image"
              />
              <span className="head-spn text-black text-xs sm:text-[10px] lg:text-[12px]">{t.navbar.n19}</span>
            </Link>
            <ul className="free-service-drop-n ">
              {serdrop?.map((sdrp) => (
                <li key={sdrp.id} >
                  <Link href={
                    sdrp.slug
                      ? { pathname: sdrp.href, query: { slug: sdrp.slug } }
                      : { pathname: sdrp.href }
                  }
                    className="free-drp-a flex items-center ">
                    <Image
                      className="free-drp-img"
                      src={sdrp?.src}
                      width={35}
                      height={35}
                      alt="free image"
                    />
                    <p className="free-ser-spn text-black text-xs">{sdrp.name}</p>
                  </Link>
                </li>
              ))
              }

            </ul>
          </li>
        </ul>
      </nav>
    </>
  );
}
