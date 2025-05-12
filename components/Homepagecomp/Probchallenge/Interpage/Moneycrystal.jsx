"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Moneycrystal() {

    const luvpujaarr = [
        {
            srcc: "/prblm/crystal1.jpg",
            nm: "Aventurine Green Ganesha (H-8cm, W-5cm) - Abhimantrit",
            old: "₹ 4,199",
            pr: "₹ 3,399",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-idol/products/aventurine-green-ganesha-abhimantrit",
        },
        {
            srcc: "/prblm/crystal2.jpg",
            nm: "Green Jade Buddha (5Cm) - Abhimantrit",
            old: "₹ 1,499",
            pr: "₹ 1,499",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-idol/products/natural-green-jade-buddha-abhimantrit",
        },
        {
            srcc: "/prblm/crystal3.jpg",
            nm: "Green Jade Turtle (H-1cm, W-3.5cm) - Abhimantrit",
            old: "₹ 1,999",
            pr: "₹ 1,499",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-idol/products/natural-green-jade-turtle-abhimantrit",
        },
        {
            srcc: "/prblm/crystal4.jpg",
            nm: "Green Aventurine Nandi (H-7cm, W-9Cm) - Abhimantrit ",
            old: "₹ 7,999 ",
            pr: "₹ 5,499",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-idol/products/natural-green-aventurine-nandi-7cm-abhimantrit",
        },
        {
            srcc: "/prblm/crystal5.jpg",
            nm: "Green Aventurine Ganesha (3cm) - Abhimantrit",
            old: "₹ 2,699 ",
            pr: "₹ 1,499",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-idol/products/natural-green-aventurine-ganesha-abhimantrit",
        },
        {
            srcc: "/prblm/crystal6.jpg",
            nm: "Green Jade Elephant (4Cm) - Abhimantrit",
            old: "₹ 1,999 ",
            pr: "₹ 1,499",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-green-jade-elephant-abhimantrit?_pos=7&_sid=ade20374c&_ss=r",
        },
        {
            srcc: "/prblm/crystal7.jpg",
            nm: "Green Jade Crystal Painted Elephant - Natural",
            old: "₹ 2,499 ",
            pr: "₹ 1,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/rose-quartz-crystal-painted-elephant-natural-copy-1?_pos=5&_sid=ade20374c&_ss=r",
        },
        {
            srcc: "/prblm/crystal8.jpg",
            nm: "Turtle With Shri Yantra (H-6Cm, W-9Cm) - Abhimantrit",
            old: "₹ 1,399 ",
            pr: "₹ 1,099 ",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/turtle-with-shri-yantra-abhimantrit?_pos=3&_sid=3d1f8db5a&_ss=r",
        },
     
    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong> Money Crystal Idols  </strong> •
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
