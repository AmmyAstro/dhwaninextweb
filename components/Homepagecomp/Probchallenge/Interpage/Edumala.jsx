"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Edumala() {

    const luvpujaarr = [
        {
            srcc: "/prblm/mala4.jpg",
            nm: "Yellow Citrine Jap Mala - Abhimantrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/mala/products/yellow-citrine-jap-mala-abhiamntrit-certified",
        },
        {
            srcc: "/prblm/mala6.png",
            nm: "Clear Quartz Jap Mala - Abhimantrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/mala/products/clear-quartz-jap-mala-abhimantrit-certified",
        },
        {
            srcc: "/prblm/mala3.jpg",
            nm: " Green Aventurine Jap Mala - Abhimantrit & Certified",
            old: "₹ 2,199",
            pr: "₹ 1,299",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/mala/products/green-aventurine-jap-mala-abhimantrit-certified",
        },
        {
            srcc: "/prblm/mala2.jpg",
            nm: "Seven Chakra Jap Mala - Abhimantrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/mala/products/seven-chakra-jap-mala-abhimantrit-certified",
        },
  
    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Education Divine Mala </strong> •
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
