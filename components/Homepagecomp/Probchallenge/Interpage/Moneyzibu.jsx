"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Moneyzibu() {

    const luvpujaarr = [
        {
            srcc: "/prblm/zibu1.jpg",
            nm: "Pyrite Zibu Coin - Abhimantrit",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-pyrite-zibu-coin-abhimantrit?_pos=2&_sid=e62c0608b&_ss=r",
        },
        {
            srcc: "/prblm/luvcoin1.jpg",
            nm: "Green Jade Zibu Coin Symbol - Abhiamntrit...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-green-jade-zibu-coin-symbol-abhiamntrit?_pos=4&_sid=cc9d9da12&_ss=r",
        },
        {
            srcc: "/prblm/jibumain.png",
            nm: "Seven Chakra Zibu Symbol Coin (Pack Of 7) - Abh...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-seven-chakra-zibu-symbol-coin-abhimantrit-certified?_pos=6&_sid=cc9d9da12&_ss=r",
        },
        {
            srcc: "/prblm/zibu2.png",
            nm: "Kuber Potli - Abhimantrit",
            old: "₹ 1,499",
            pr: "₹ 1,049",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/pyrite/products/kuber-potli-abhimantrit-certified",
        },
    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Money Related Zibu Stones </strong> •
                    </h1>
                    <div className="love-product-new grid md:grid-cols-4 grid-cols-2 gap-4">
                        {luvpujaarr.map((luvpuj, index) => (
                            <Link key={index} href={luvpuj.href} className="max-w-xs rounded-xl overflow-hidden  bg-white">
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
