"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Jobidol() {

    const luvpujaarr = [
        {
            srcc: "/prblm/cq2.jpg",
            nm: "Clear Quartz Angel Crystal Stone (3.5cm) - Abhimantrit",
            old: "₹ 2,199",
            pr: "₹ 1,199",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/clear-quartz-angel-crystal-stone-abhimantrit?_pos=11&_sid=73ae549f9&_ss=r",
        },
        {
            srcc: "/prblm/cq3.jpg",
            nm: " Natural Stone Clear Quartz Shivling (3cm) - Abhimantrit",
            old: "₹ 2,199",
            pr: "₹ 1,299",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-stone-clear-quartz-shivling-3cm-abhimantrit?_pos=7&_sid=73ae549f9&_ss=r",
        }, 
        {
            srcc: "/prblm/cq4.jpg",
            nm: " Natural Stone Clear Quartz Ganesh (4 Cm) - Abhimantrit",
            old: "₹ 5,699",
            pr: "₹ 2,699",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-stone-clear-quartz-ganesh-4-cm-abhimantrit?_pos=26&_sid=9c435bb33&_ss=r",
        },     
        {
            srcc: "/prblm/brass8.jpg",
            nm: " Brass Bullock Cart - Abhimantrit",
            old: "₹ 5,699",
            pr: "₹ 2,699",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/vastu-1/products/brass-bullock-cart-abhimantrit",
        }, 
        {
            srcc: "/prblm/brass9.jpg",
            nm: "Brass Camel Statue - Abhimantrit",
            old: "₹ 5,699",
            pr: "₹ 2,699",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/vastu-1/products/brass-camel-statue-abhimantrit",
        }, 
        {
            srcc: "/prblm/brass10.jpg",
            nm: "Brass Banana Tree - Abhimantrit",
            old: "₹ 5,699",
            pr: "₹ 2,699",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/vastu-1/products/brass-banana-tree-abhimantrit",
        }, 
    
    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Crystal Idols </strong> •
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
