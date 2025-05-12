"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Moneycombo() {

    const luvpujaarr = [
        {
            srcc: "/prblm/jobcomb.jpg",
            nm: "Education Power Combo of 3: Education Bracelet, Citrine Pendant & Tara Pujan Yantra",
            old: "₹ 5,797",
            pr: "₹ 2,897",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/pyrite/products/education-power-trio-education-bracelet-citrine-pendant-tara-pujan-yantra",
        },
        {
            srcc: "/prblm/combo1.jpg",
            nm: "Wealth & Prosperity Combo of 3: Money Magnet Pro Bracelet, Kuber Yantra & Seven Chakra Pendant",
            old: "₹ 7,697",
            pr: "₹ 3,297",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/pyrite/products/wealth-prosperity-trio-money-magnet-bracelet-kuber-yantra-seven-chakra-pendant",
        }, 
        {
            srcc: "/prblm/combo2.jpg",
            nm: "Golden Pyrite Cubical Bracelet & Shiv Netra Bracelet - Abhimantrit & Certified",
            old: "₹ 3,199",
            pr: "₹ 1,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/combo/products/golden-pyrite-cubical-bracelet-shiv-netra-bracelet-abhimantrit-certified",
        },  
        {
            srcc: "/prblm/combo2.jpg",
            nm: "Golden Pyrite Cubical Bracelet & Shiv Netra Bracelet - Abhimantrit & Certified",
            old: "₹ 3,199",
            pr: "₹ 1,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/combo/products/golden-pyrite-cubical-bracelet-shiv-netra-bracelet-abhimantrit-certified",
        },  
        {
            srcc: "/prblm/combo3.jpg",
            nm: "Shiv Netra Bracelet & Golden Pyrite Pyramid Thread Bracelet - Abhimantrit & Certified",
            old: "₹ 2,999",
            pr: "₹ 1,899",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/combo/products/shiv-netra-bracelet-golden-pyrite-pyramid-thread-bracelet-abhimantrit-certified",
        },     
        {
            srcc: "/prblm/hcombo1.jpg",
            nm: "Health and Wealth (Golden Pyrite & Good Healt...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/health-and-wealth-golden-pyrite-good-health-well-being-bracelet-abhimantrit-certified?_pos=2&_sid=4903358c6&_ss=r",
        },
    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Health Related Combos </strong> •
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
