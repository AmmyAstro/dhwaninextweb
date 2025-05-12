"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Edupen() {

    const luvpujaarr = [
        {
            srcc: "/prblm/edupen.jpeg",
            nm: "Natural Citrine Crystal Pendant for Success ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-citrine-rapping-stone-pendant-abhimantrit-certified?_pos=20&_sid=63bcaeb60&_ss=r",
        },
        {
            srcc: "/prblm/jobpen.jpg",
            nm: "High Financial Status, Success in Job &...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/yellow-citrine-crystal-pendant?_pos=7&_sid=63bcaeb60&_ss=r",
        },
        {
            srcc: "/prblm/cqpen1.jpg",
            nm: "Clear Quartz Ganesha Pendant - Abhimantrit",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/pendants/products/clear-quartz-ganesha-pendant-abhimantrit",
        },
        {
            srcc: "/prblm/jobpen1.jpg",
            nm: "Clear Quartz Stone Tree of Life Pendant for Personal and Business Growth – Abhimantrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/pendants/products/clear-quartz-tree-of-life-teardrop-pendant-abhimantrit-certified",
        },
        {
            srcc: "/prblm/cqpen2.jpg",
            nm: "Removes Depression, Anger & Anxiety: Clear Quartz Seven Chakra Pendant - Abhimantrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/pendants/products/seven-chakra-pendant-clear-quartz-stone-abhimantrit-certified",
        },
        {
            srcc: "/prblm/pendat1.jpg",
            nm: "Seven Chakra Pendant (Multi - Stone) - Abhimantrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/pendants/products/seven-chakra-pendant-multi-stone-abhimantrit-certified",
        },
        {
            srcc: "/prblm/pendant2.jpg",
            nm: "Seven Chakra Wrapping Pencil Pendant (1 Piece) - Abhimantrit & Certified",
            old: "₹ 1,099",
            pr: "₹ 799",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/pendants/products/natural-seven-chakra-rapping-pencil-pendant-abhimantrit-certified",
        },
        {
            srcc: "/prblm/pendant3.jpg",
            nm: "Clear Quartz Pencil Pendant (1 Piece) - Abhimantrit & Certified",
            old: "₹ 699",
            pr: "₹ 499",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/pendants/products/natural-clear-quartz-pencil-pendant-abhimantrit-certified",
        },

    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Education Related Pendants  </strong> •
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
