"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";
import { IoCall, IoVideocam } from "react-icons/io5";

export default function Marriageprob() {
    const lovepro = [
        {
            img: "/prblm/marbrace.png",
            name: "Marriage Bracelets",
            href: "https://shop.dhwaniastro.com/collections/love-relationship-marriage",
        },
        {
            img: "/prblm/edupen.jpeg",
            name: "Marriage Pendants",
            href: "https://shop.dhwaniastro.com/collections/love-relationship",
        },
        {
            name: " Marriage Combo ",
            img: "/prblm/marcombo.jpg",
            href: "/homepage/marriage/marcombo"
        },
        {
            name: " Marriage Yantra & Pyramid ",
            img: "/prblm/marpyra.jpg",
            href: "/homepage/marriage/marpyra"
        },
        {
            name: "Marriage Ring ",
            img: "/prblm/eduring.jpg",
            href : "/homepage/marriage/marrings",
        },

        {
            name: " Marriage Protective Kavach ",
            img: "/prblm/marp8.png",
            href: "https://shop.dhwaniastro.com/products/shigra-vivah-kavach?_pos=17&_sid=c710770be&_ss=r"
        },
        {
            name: " Marriage Crystal Tree ",
            img: "/prblm/tree4.jpg",
            href: "/homepage/marriage/martree"
        },

    ];
    const luvpujaarr = [
        {
            srcc: "/prblm/marp1.jpg",
            nm: "Marriage Obstacle Removal Puja & Remedy: Quic...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/marriage-obstacle-removal-puja-remedy-quick-marriage-solutions-with-powerful-marriage-rituals?_pos=2&_sid=c710770be&_ss=r",
        },
        {
            srcc: "/prblm/marp2.jpg",
            nm: "Katyayani Puja & Yanja: Resolve Marital Issues  ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/katyayani-puja-yanja-resolve-marital-issues-with-powerful-marriage-problem-rituals?_pos=6&_sid=c710770be&_ss=r",
        },
        {
            srcc: "/prblm/marp3.jpg",
            nm: "Mangala Gauri Puja & Remedy: Solve Marriage...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/mangala-gauri-puja-remedy-solve-marriage-problems-with-gauri-vivah-puja?_pos=8&_sid=c710770be&_ss=r",
        },
        {
            srcc: "/prblm/marp4.jpg",
            nm: "Vivah Dosh Nivaran Puja & Yajna: To Resolve Is ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/vivah-dosh-nivaran-puja-yajna-to-resolve-issues-related-to-marriage-delays-or-problems-in-married-life?_pos=9&_sid=c710770be&_ss=r",
        },
        {
            srcc: "/prblm/marp5.jpg",
            nm: "Manglik Dosh Nivaran Puja & Yajna: To Resolve ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/manglik-dosh-nivaran-puja-yajna-to-resolve-issues-caused-by-manglik-dosh-which-can-affect-marriage-and-relationships?_pos=10&_sid=c710770be&_ss=r"
        },
        {
            srcc: "/prblm/marp6.jpg",
            nm: "Kumbha Vivah Puja & Yajna: For Women with Ma...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/kumbha-vivah-puja-yajna-for-women-with-manglik-dosha-or-facing-delayed-marriage-seeking-to-resolve-astrological-issues-affecting-marital-prospects?_pos=11&_sid=564621a0b&_ss=r"
        },
        {
            srcc: "/prblm/marp7.jpg",
            nm: "Mangal Puja & Yajna For Mangal (Manglik) Graha...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/mangal-puja-remedy?_pos=12&_sid=564621a0b&_ss=r"
        },
        {
            srcc: "/prblm/jobp3.jpg",
            nm: "Lagna Dosha Nirvaran Puja & Yajna: For Resolvi...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/lagna-dosha-nirvaran-puja-yajna-for-resolving-issues-related-to-the-lagna-ascendant-especially-if-it-causes-delay-in-marriage-or-career-progress?_pos=13&_sid=564621a0b&_ss=r"
        },

    ];
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">
                <div className="consult-love flex flex-col items-center gap-2 ">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1   text-center font-semibold">
                        • Marriage Related <strong>Upayas by Dhwani Astro</strong> •
                    </h1>

                    <div className="grid grid-cols-5 gap-10 text-black items-center px-5 py-3 shadow-lg border border-red-300 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100">
                        <div className="flex items-center justify-center">
                            <Image
                                src={"/prblm/marriage.jpeg"}
                                alt="love image"
                                height={100}
                                width={100}
                                className="rounded-lg w-40 h-auto"
                            />
                        </div>
                        <div className="flex-flex-col gap-2 items-center col-span-3">
                            <h5 className="text-xl font-semibold">
                                Marriage Related Consultation
                            </h5>
                            <span className="text-base font-bold">

                                ₹2,511.00 – ₹4,111.00
                            </span>
                            <div className="flex flex-col gap-1 text-sm">
                                <h6 className="text-base font-semibold pt-2">
                                    When & Why you need to seek Marriage Consultation :
                                </h6>
                                <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                    <li>
                                        <u>
                                            <i>Delay in Marriage or Inability to Find a Suitable Match : </i>
                                        </u>
                                        A malefic influence on the 7th house (house of marriage) or presence of Manglik dosha can delay marriage or cause obstacles in matchmaking. Astrology helps identify causes and suggests timely remedies.
                                    </li>
                                    <li>
                                        <u>
                                            <i>Repeated Breakups or Failed Proposals : </i>
                                        </u>
                                        An afflicted Venus or 7th lord may cause instability in relationships or failed commitments. A consultation reveals planetary imbalances and how to correct them.
                                    </li>
                                    <li>
                                        <u>
                                            <i>
                                                Concern About Marital Compatibility or Kundli Matching :
                                            </i>
                                        </u>
                                        Astrology offers in-depth Kundli Milan (horoscope matching) to assess compatibility in emotional, mental, and physical aspects—important for a harmonious married life.
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5">
                            <button
                                // onClick={handleNextClick}
                                className=" flex items-center gap-2  next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                            >

                                <IoCall className="text-2xl" />
                                <span className="text-xs md:text-sm">
                                    Book your Audio <br /> consultation
                                </span>
                            </button>
                            <button
                                // onClick={handleNextClick}
                                className="flex items-center gap-2 next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                            >
                                <IoVideocam className="text-2xl" />

                                <span className="text-xs md:text-sm">
                                    Book your Video <br /> consultation
                                </span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Marriage Related Products & Services </strong>
                        •
                    </h1>

                    <div className="love-product-new grid md:grid-cols-4 grid-cols-3  gap-4">
                        {lovepro.map((lp, index) => (
                            <Link
                                href={lp.href}
                        
                                key={index}
                                target="-"
                                className="free_store_pro-home  w-auto h-70"
                            >
                                <Image
                                    className="store-img-home"
                                    src={lp.img}
                                    unoptimized
                                    height={120}
                                    width={120}
                                    loading="lazy"
                                    alt="Personalized services"
                                />
                                <div className="flex items-center justify-center absolute bottom-2 w-[100%] left-0">
                                    <h3 className="prblm-txt w-[90%] rounded-full border justify-self-center self-center  place-self-center text-xs sm:text-sm ">
                                        {lp.name}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                        ;
                    </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Puja & Havans for Marriage </strong>
                        •
                    </h1>
                    <div className="love-product-new grid grid-cols-4 gap-4">
                        {luvpujaarr.map((luvpuj, index) => (
                            <Link
                                key={index}
                                href={luvpuj.href}
                                className="max-w-xs rounded-xl overflow-hidden  bg-white"
                            >
                                <div className="relative rounded-lg overflow-hidden w-full h-64">
                                    <Image
                                        src={luvpuj.srcc}
                                        alt="Puja for Relationship Problems"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-2">
                                    <h3 className="text-sm font-medium text-gray-800 truncate">
                                        {luvpuj.nm}
                                    </h3>
                                    <div className="mt-1 flex items-center space-x-2">
                                        <span className="line-through text-gray-400 text-sm">
                                            {luvpuj.old}
                                        </span>
                                        <span className="text-lg font-semibold text-black">
                                            {luvpuj.pr}
                                        </span>
                                        <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-2 py-0.5 rounded">
                                            {luvpuj.off}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                        ;
                    </div>
                </div>
            </div>
        </section>
    );
}
