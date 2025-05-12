"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Moneytree() {

    const luvpujaarr = [
        {
            srcc: "/prblm/tree1.jpg",
            nm: "Promotes Wealth Attraction & Money Growth: Green Jade Tree - Abhimantrit",
            old: "₹ 2,099",
            pr: "₹ 1,649",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/green-aventurine-tree-abhimantrit",
        },
        {
            srcc: "/prblm/tree2.jpeg",
            nm: "High Financial Status, Success in Job & Profession: Yellow Citrine Tree - Abhimantrit",
            old: "₹ 1,999",
            pr: "₹ 1,499",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/high-financial-status-success-in-job-profession-yellow-citrine-tree-abhimantrit",
        },
        {
            srcc: "/prblm/tree3.jpg",
            nm: "Natural Pyrite Crystal Tree - Abhimantrit",
            old: "₹ 2,099",
            pr: "₹ 1,649",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/natural-pyrite-crystal-tree-abhimantrit",
        },
        {
            srcc: "/prblm/jobtree2.jpg",
            nm: "Seven Chakra Tree (21Cm) - Abhimantrit",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/natural-seven-chakra-tree-abhimantrit",
        },
        {
            srcc: "/prblm/jobtree3.jpg",
            nm: "Removes Depression, Anger & Anxiety: Clear Quartz Tree - Abhimantrit...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/clear-quartz-tree",
        },
        {
            srcc: "/prblm/jobtree4.jpg",
            nm: "Green Aventurine Tree (20Cm) - Abhimantrit",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/natural-green-aventurine-tree-abhimantrit",
        },
        {
            srcc: "/prblm/jobtree5.jpeg",
            nm: "Seven Chakra Tree - Abhimantrit",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/seven-chakra-tree-abhimantrit",
        },
        {
            srcc: "/prblm/jobtree6.jpeg",
            nm: "Mix Gemstone Tree - Abhimantrit",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/mix-gemstone-tree-abhimantrit",
        },
        {
            srcc: "/prblm/jobtree7.jpg",
            nm: "Protects from evil effects and brings positive energy Tree (Gomti Chakra & Rudraksh Tree) 14Cm - Abhimantrit",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/protects-from-evil-effects-and-brings-positive-energy-tree-gomti-chakra-rudraksh-tree-abhimantrit",
        },
     
         

    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Money Related Crystal Trees  </strong> •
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
