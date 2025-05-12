"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Healthmala() {

    const luvpujaarr = [
        {
            srcc: "/prblm/mala8.jpg",
            nm: "Red Carnelian Mala - Abhiamntrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/mala/products/red-carnelian-mala-abhiamntrit-certified",
        },
        {
            srcc: "/prblm/mala9.jpg",
            nm: "Shree Ram Darbar Tulsi Kanthi Mala - Abhimantrit",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/mala/products/shree-ram-darbar-tulsi-mala-abhimantrit-certified",
        },
        {
            srcc: "/prblm/mala10.jpg",
            nm: " Hanuman Ji Tulsi Kanthi Mala - Abhimantrit",
            old: "₹ 2,199",
            pr: "₹ 1,299",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/mala/products/hanuman-ji-tulsi-mala-abhimantrit-certified",
        },
        {
            srcc: "/prblm/mala11.jpg",
            nm: "Bageshwardham Pendant - Abhimantrit",
            old: "₹ 2,199",
            pr: "₹ 1,299",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/mala/products/bageshwardham-pendant-abhimantrit-certified",
        },
        {
            srcc: "/prblm/mala13.jpg",
            nm: "Tulsi Mala - Abhimantrit & Certified",
            old: "₹ 2,199",
            pr: "₹ 1,299",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/mala/products/tulsi-mala-abhimantrit-certified",
        },
        {
            srcc: "/prblm/mala12.jpg",
            nm: "Attract Luck, Enhance Intuition, Improve Health & Skin: Amethyst Jap Mala - Abhimantrit & Certified",
            old: "₹ 2,199",
            pr: "₹ 1,299",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/mala/products/amethyst-jap-mala-abhimantrit-certified",
        },
        {
            srcc: "/prblm/mala2.jpg",
            nm: "Seven Chakra Jap Mala - Abhimantrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/mala/products/seven-chakra-jap-mala-abhimantrit-certified",
        },
        {
            srcc: "/prblm/mala14.png",
            nm: "Aura Crystal Jap Mala - Abhimantrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/mala/products/aura-crystal-jap-mala-abhimantrit-certified",
        },
    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Health Divine Mala </strong> •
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
