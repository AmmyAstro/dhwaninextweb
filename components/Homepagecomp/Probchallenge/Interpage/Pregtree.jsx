"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Pregtree() {

    const luvpujaarr = [
        {
            srcc: "/prblm/tree4.jpg",
            nm: "Strengthen Planet Mars (Mangal) & Sun Bracelet: Red Carnelian Crystal Tree - Abhimantrit",
            old: "₹ 6,999",
            pr: "₹ 5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/strengthen-planet-mars-mangal-sun-bracelet-red-carnelian-crystal-tree-abhimantrit",
        },
        {
            srcc: "/prblm/jobtree2.jpg",
            nm: "Seven Chakra Tree (21Cm) - Abhimantrit",
            old: "₹ 6,999",
            pr: "₹ 5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/natural-seven-chakra-tree-abhimantrit",
        },
        {
            srcc: "/prblm/jobtree3.jpg",
            nm: "Removes Depression, Anger & Anxiety: Clear Quartz Tree - Abhimantrit...",
            old: "₹ 6,999",
            pr: "₹ 5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/clear-quartz-tree",
        },
        {
            srcc: "/prblm/jobtree6.jpeg",
            nm: "Mix Gemstone Tree - Abhimantrit",
            old: "₹ 6,999",
            pr: "₹ 5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/mix-gemstone-tree-abhimantrit",
        },
        {
            srcc: "/prblm/jobtree5.jpeg",
            nm: "Seven Chakra Tree - Abhimantrit",
            old: "₹ 6,999",
            pr: "₹ 5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/seven-chakra-tree-abhimantrit",
        },
        {
            srcc: "/prblm/tree5.jpg",
            nm: "Mental Stress Relief & Confidence: Moonstone Crystal Tree - Abhimantrit",
            old: "₹ 6,999",
            pr: "₹ 5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/mental-stress-relief-confidence-moonstone-crystal-tree-abhimantrit",
        },
        {
            srcc: "/prblm/tree6.jpeg",
            nm: "Carnelian Tree - Abhimantrit & Certified",
            old: "₹ 6,999",
            pr: "₹ 5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/no-name-tree",
        },
        {
            srcc: "/prblm/tree7.jpeg",
            nm: "Attract Luck, Enhance Intuition, Improve Health & Skin: Amethsyt Tree - Abhimantrit",
            old: " ₹ 2,149",
            pr: "₹ 1,749",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/attract-luck-enhance-intuition-improve-health-skin-amethsyt-tree-abhimantrit",
        },
  

    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Pregnancy Related Crystal Trees  </strong> •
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
                                    <div className="mt-1 flex items-center space-x-0 justify-between ">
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
