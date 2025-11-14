"use client";
import Image from "next/image";
import Link from "next/link";

import Callchatsec from "../Smcompo/Callchatsec";
import Freereport from "../Smcompo/Freereport";
import Recastro from "../Smcompo/Recastro";
import dynamic from "next/dynamic";

const loadIcon = (name) =>
  dynamic(() => import("react-icons/fa").then((mod) => mod[name]));
const loadfaa = (name) =>
  dynamic(() => import("react-icons/fa6").then((mod) => mod[name]));
const FaRegCommentDots = loadIcon("FaRegCommentDots");
const FaCalendarAlt = loadIcon("FaCalendarAlt");
const FaHeart = loadIcon("FaHeart");
const FaXTwitter = loadfaa("FaXTwitter");



const categories = [
    { name: "Horoscope", smanme: "H" },
    { name: "Festivals", smanme: "F" },
    { name: "Transits & Retrograde", smanme: "T" },
    { name: "Celebrities", smanme: "C" },
    { name: "Numerology", smanme: "N" },
    { name: "Zodiacs & Planets", smanme: "Z" },
    { name: "Vedic astrology", smanme: "V" },
    { name: "Mythological Stories", smanme: "M" },
    { name: "Kundli", smanme: "K" },
    { name: "Remedies & Healing", smanme: "R" },
    { name: "Puja Vidhi", smanme: "P" },
    { name: "Mandir", smanme: "M" },
    { name: "Sports", smanme: "S" },
    { name: "Buisness", smanme: "B" },
    { name: "Palmistry", smanme: "P" },
    { name: "Tarot Reading", smanme: "T" },
    { name: "Vastu & Feng-Shui", smanme: "V" },
    { name: "Aarti, Chalisa & Mantra", smanme: "A" },
    { name: "Gemstones", smanme: "G" },
    { name: "Predictions", smanme: "P" },
];
const mvblarr = [
    { src: "/prblm/jobp4.jpg", state: "3 Zodiac Signs that will see a rise in wealth in 2025" },
    { src: "/prblm/jobp4.jpg", state: "5 Remedies that will helop you in this year" },
    { src: "/prblm/marriage.jpeg", state: "10 Universe Signs in wealth in 2025" },
]
const recblarr = [
    { src: "/prblm/educat.jpeg", state: "3 Zodiac Signs that will see a rise in wealth in 2025" },
    { src: "/prblm/jobb.jpeg", state: "5 Remedies that will helop you in this year" },
    { src: "/prblm/educat.jpeg", state: "10 Universe Signs in wealth in 2025 ghrthjr rth 44hw h6" },
]
export default function Inblog() {
    return (
        <section className="flex flex-col gap-10 w-[100%] md:w-[90%] py-10 ">
            <section className="blog-category-main flex flex-col lg:flex-row  gap-5">
                <div className="blog-sec-callchat flex flex-col gap-3 md:gap-5  basis-3/4 items-center justify-start">
                    <div className=" flex  flex-col gap-3 justify-center items-center">
                        <h6 className="text-[#000] text-xl lg:text-2xl font-semibold">
                            Onam Festival 2024: Dates, Rituals and Significance
                        </h6>
                        <div className="bldate-nw w-100 blog-date-card flex items-center justify-between ">
                            <span className="bldat1-nw flex items-start justify-between flex-col gap-2">
                                <span className="bl-d-t-nw flex items-center text-[#000] gap-3">
                                    <FaCalendarAlt />
                                    <span className="text-xs">March 15</span>
                                </span>
                                <span className="bl-d-c-nw text-xs text-[#000]">
                                    By: Suman Ghosh
                                </span>
                            </span>

                            <span className="bldat1-nw bld-mob flex items-end justify-between gap-2 flex-col">
                                <span className="bl-d-t-nw flex items-center gap-3 text-[#000]">
                                    <FaXTwitter />

                                    <FaHeart className="text-red-500" />
                                </span>
                                <span className="bl-d-c-nw flex items-center text-[#000] gap-2">
                                    <FaRegCommentDots />
                                    <span className="text-xs">Comments</span>
                                </span>
                            </span>
                        </div>
                        <div className="w-full flex-col sm:flex-row flex rounded-lg overflow-hidden">
                            <div className="img-blog-nw basis-4/6">
                                <Image
                                    src="/ds-img/onman.webp"
                                    width={100}
                                    height={100}
                                    unoptimized
                                    alt="blog image"
                                    className="w-full h-full"
                                />
                            </div>
                            <div className="basis-2/6 bg-[#a298bd8e] p-5 flex items-center justify-center">
                                <div className=" blog-side-con gap-2 flex flex-col items-center justify-center">
                                    <h6 className="text-[#000] text-base font-semibold text-center">
                                        Need Guidance On Your Problems?
                                    </h6>
                                    <p className="text-[#000] text-sm text-center">
                                        Consult With The Best Online Astrologers
                                    </p>
                                    <div className=" flex  sm:flex-col w-full gap-2">
                                        <Link href={"/homepage/callAstro"}>

                                            <button aria-label="Talk To Astrologers"
                                                type="button"
                                                className="rounded-full hover:scale-102 cursor-pointer w-full bg-green-600 p-3 text-xs"
                                            >
                                                Talk To Astrologers
                                            </button>
                                        </Link>
                                        <Link href={"/homepage/chatAstro"}>

                                            <button aria-label="Chat With Astrologers"
                                                type="button"
                                                className="rounded-full hover:scale-102 w-full cursor-pointer bg-green-600 p-3 text-xs"
                                            >
                                                Chat With Astrologers
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="blog-content-sec">
                            <p className="text-[#000] text-base py-5 font-medium ">
                                One of the most asked questions is which is the best day for a
                                haircut or nail cut? As per astrology, there are many limitations
                                on the cutting of hair and nails.
                            </p>

                            <div className="blog-para-img">
                                <div className="bg-con-bx">
                                    <h5 className="text-sm text-[#000] font-medium">
                                        Onam Festival 2024: Dates
                                    </h5>
                                    <p className="text-sm text-[#000]">
                                        The main Onam festival is celebrated on 12th September 2024 on
                                        Sunday. However, the ritual is related to the Onam Festival
                                        this year starting on 6th September 2024 on Thursday and will
                                        continue till 17th September 2024 on Tuesday. There are
                                        different rituals related to Thiruvonam 2024 between 6th
                                        September 2024 to 17th September 2024.
                                    </p>
                                    <p className="text-[#000] text-sm">
                                        Onam (Hindu New Year) is a festival celebrated on the 27th of
                                        January, marking the beginning of the new year in Hinduism. It
                                        is a time of renewal and rebirth, symbolizing the
                                        transformation of life from the cycle of birth, death, and
                                        rebirth. The festival is popular among Hindus and other
                                        communities, and it is believed to bring about a sense of
                                        renewal, spiritual growth, and a new beginning for all beings.
                                        Onam has been celebrated in various forms and styles
                                        throughout history, with various festivals and celebrations
                                        being held annually. In this blog, we will explore the
                                        significance of Onam, the dates of its festivals, and some
                                        popular rituals associated with it. Let's dive into the
                                        details.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Callchatsec />
                </div>
                <div className="category-sec basis-1/4 flex items-start justify-center">
                    <div className="da-store-card-nw grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-1 gap-5  items-start">
                        <div className="blog-cat-nw rounded-2xl">
                            <h6 className=" text-xl font-semibold text-center  text-[#000]">
                                Dhwani Shop
                            </h6>
                            <div className="">
                                <Link href="https://shop.dhwaniastro.com/" className="decoration-none">
                                    <div className="category-nw flex flex-col rounded-lg overflow-hidden">
                                        <div className="bl-cath-f">
                                            <Image
                                                src="/ds-img/onman.webp"
                                                width={100}
                                                height={50}
                                                className="bl-hin h-50 w-full"
                                                alt="store image "
                                            />
                                        </div>
                                        <div className="b-fest-con-nw">
                                            <p className="b-fest-d">
                                                Dhwani Shop: Premium Religious Gifts, Gemstones, & Decor
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        <div className="blog-cat-nw rounded-2xl md:block">
                            <h6 className="text-xl font-semibold text-center  text-[#000]">Category</h6>
                            <div className="bl-cat-main-nw grid grid-cols-3 lg:grid-cols-2 max-h-[400px] overflow-y-scroll">
                                {categories.map((categories, index) => (
                                    <Link href="#" key={index} className="category-nw flex flex-col  items-center justify-center">
                                        <div className="bl-cat-nw">{categories.smanme}</div>
                                        <h6 className="text-xs md:font-semibold text-[#000] text-center">{categories.name}</h6>
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <div className="most-wrapper">
                                <div className="blog-cat zoom-image bg-purple-200 rounded-xl p-2">
                                    <h5 className="text-center  text-black text-lg font-semibold py-2">Most Viewed </h5>
                                    <div className="flex flex-col gap-2">
                                        {mvblarr.map((mv, index) => (
                                            <Link key={index} href="https://store.dhwaniastro.com/" className="text-decoration-none">
                                                <div className=" bg-[#ffffffba] pr-2 rounded-full  flex gap-2 items-center hover:scale-102">
                                                    <div className="trend-bi w-14 h-14 rounded-full overflow-hidden object-cover"><Image src={mv.src} className="trend-img object-cover  w-full h-full" width={100} height={100} alt="" />
                                                    </div>
                                                    <p className="text-[14px] w-[15rem] text-gray-600 line-clamp-2">{mv.state}</p>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="rec-wrapper">
                                <div className="blog-cat zoom-image bg-purple-200 rounded-xl p-2">
                                    <h5 className="text-center  text-black text-lg font-semibold py-2">Recent Blogs </h5>
                                    <div className="flex flex-col gap-2">
                                        {recblarr.map((rec, index) => (
                                            <Link key={index} href="https://store.dhwaniastro.com/" className="text-decoration-none">
                                                <div className="bg-[#ffffffba] pr-2 rounded-full  flex gap-2 items-center hover:scale-102">
                                                    <div className="trend-bi w-14 h-14 rounded-full overflow-hidden object-cover"><Image src={rec.src} className="trend-img object-cover  w-full h-full" width={100} height={100} alt="" />
                                                    </div>
                                                    <p className="text-[14px] w-[15rem] text-gray-600 line-clamp-2">{rec.state}</p>

                                                </div>
                                            </Link>
                                        ))}

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
            <Freereport />
            <Recastro />
        </section>
    );
}
