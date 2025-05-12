"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Moneyring() {

    const luvpujaarr = [
        {
            srcc: "/prblm/eduring.jpg",
            nm: "High Financial Status, Success in Job & Profession: Yellow ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/education-job-career-1/products/high-financial-status-success-in-job-profession-citrine-ring-abhimantrit-certified",
        },
        {
            srcc: "/prblm/edri.jpg",
            nm: "Develop Sharp Intellect and Enhance Growth Opportuni...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/education-job-career-1/products/develop-sharp-intellect-and-enhance-growth-opportunities-panna-real-emerald-ring-abhimantrit-certified",
        },  
        {
            srcc: "/prblm/cqring.jpg",
            nm: "Removes Depression, Anger & Anxiety: Clear Quartz Rin...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-rings/products/removes-depression-anger-anxiety-clear-quartz-ring-abhimantrit-certified",
        },     
        {
            srcc: "/prblm/ring1.jpg",
            nm: "Promotes Wealth Attraction & Money Growth: Green Aventurine Ring - Abhimantrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/crystal-rings/products/promotes-wealth-attraction-money-growth-green-aventurine-ring-abhimantrit-certified",
        },       

    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Money Realted Rings  </strong> •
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
