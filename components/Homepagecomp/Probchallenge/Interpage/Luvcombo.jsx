"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Luvcombo() {

    const luvpujaarr = [
        {
            srcc: "/prblm/luvcombo1.jpg",
            nm: "Forever Love (Love Marriage Bracelet & Rose Qua...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/forever-love-love-marriage-bracelet-rose-quartz-seven-chakra-pendant-abhimantrit-certified?_pos=3&_sid=14a4dbb2a&_ss=r",
        },
        {
            srcc: "/prblm/luvcombo2.jpg",
            nm: "Love Magnet (Turquoise & Premium Love Marriag...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/love-magnet-turquoise-premium-love-marriage-bracelet-ahimantrit-certified?_pos=4&_sid=14a4dbb2a&_ss=r",
        },
        {
            srcc: "/prblm/luvcombo3.jpg",
            nm: "   Couple FOREVER LOVE Combo Bracelets - Abhi...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/couple-bracelet-amazonite-bracelet-abhimantrit-certified?_pos=9&_sid=14a4dbb2a&_ss=r",
        },
        {
            srcc: "/prblm/luvcombo4.jpg",
            nm: "Rose Quartz & Green Aventurine Bracelet Com...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/rose-quartz-with-green-aventurine-rose-quartz-with-rose-quartz-combo-abhimantrit-certified?_pos=43&_sid=f27aed02d&_ss=r",
        },
        {
            srcc: "/prblm/luvcombo5.jpg",
            nm: "Rose Quartz Bracelet with Evil Eye & Hamsa Han...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/rose-quartz-bracelet-with-evil-eye-hamsa-hand-charm-combo-abhimantrit-certified?_pos=45&_sid=f27aed02d&_ss=r",
        },
        {
            srcc: "/prblm/luvcombo6.jpg",
            nm: "  Timeless Beauty (Rose Quartz & Glowing Skin Bracelet...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/timeless-beauty-rose-quartz-glowing-skin-bracelet-abhimantrit-certified?_pos=46&_sid=f27aed02d&_ss=r",
        },
        {
            srcc: "/prblm/luvcombo7.jpg",
            nm: "Rose Quartz Bracelet with Evil Eye & Hamsa Han...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/pyaar-bhi-paisa-bhi-rose-quartz-yellow-citrine-bracelet-abhimantrit-certified?_pos=66&_sid=3f7dd9280&_ss=r",
        },
        {
            srcc: "/prblm/luvcombo8.jpg",
            nm: "Rose Quartz & Golden Pyrite Bracelet Combo...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/rose-quartz-golden-pyrite-bracelet-combo-abhimantrit-certified?_pos=49&_sid=f702ac15b&_ss=r",
        },  
        {
            srcc: "/prblm/luvcombo9.jpg",
            nm: "Rose Quartz & Black Sulemani Star Quality Bracelet...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"  https://shop.dhwaniastro.com/products/rose-quartz-black-sulemani-bracelet-combo-abhimantrit-certified?_pos=50&_sid=f702ac15b&_ss=r   ",
        },  
         

    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Love & Relationship Products & Services  </strong> •
                    </h1>
                    <div className="love-product-new grid md:grid-cols-4 grid-cols-2 gap-4">
                        {luvpujaarr.map((luvpuj, index) => (
                            <Link key={index} href={luvpuj.href}  className="max-w-xs rounded-xl overflow-hidden  bg-white">
                                <div className="relative rounded-lg overflow-hidden w-full md:h-64 h-30">
                                    <Image
                                        src={luvpuj.srcc}
                                        alt="Puja for Relationship Problems"
                                        fill
                                        className="object-cover" />
                                </div>
                                <div className="p-2">
                                    <h3 className="text-xs md:text-sm font-semibold text-gray-800 truncate">
                                        {luvpuj.nm}
                                    </h3>
                                    <div className="mt-1 flex items-center space-x-0 justify-between">
                                        <span className="line-through text-gray-400 md:text-sm text-xs">
                                            {luvpuj.old}
                                        </span>
                                        <span className="md:text-lg text-sm font-semibold text-black">
                                            {luvpuj.pr}
                                        </span>
                                        <span className="bg-purple-100 text-purple-700 md:text-xs text-[10px]  font-semibold px-2 py-0.5 rounded">
                                            {luvpuj.off}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))} ;
                    </div>
                </div>

            </div>
        </section>
    );
}
