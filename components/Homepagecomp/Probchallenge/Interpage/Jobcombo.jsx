"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Jobcombo() {

    const luvpujaarr = [
        {
            srcc: "/prblm/jobcombo1.jpg",
            nm: "Sarkari Naukari ka Ramban (Govt & Competitive Exam ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/education-job-career-1/products/sarkari-naukari-ka-ramban-govt-competitive-exam-yellow-citrine-bracelet-abhimantrit-certified",
        },
        {
            srcc: "/prblm/jobcombo2.jpg",
            nm: "Key to Success (Clear Quartz and Academic & Career S...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/education-job-career-1/products/key-to-success-clear-quartz-and-academic-career-success-bracelet-abhimantrit-certified",
        },
        {
            srcc: "/prblm/educombo.jpg",
            nm: "Education Power Combo of 3: Education Bracelet, Citrine Pendant & Tara Pujan Yantra...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/education-power-trio-education-bracelet-citrine-pendant-tara-pujan-yantra?_pos=10&_sid=ff11f8f0b&_ss=r",
        },
        {
            srcc: "/prblm/cqcombo.jpg",
            nm: "Chain ki Nind (Howlite & Clear Quartz Bracelet) - Abhimantrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/chain-ki-nind-howlite-clear-quartz-bracelet-abhimantrit-certified?_pos=52&_sid=3f26a1335&_ss=r",
        },
        {
            srcc: "/prblm/jobcombo3.jpg",
            nm: "Business Success and Growth Bracelet & Seven Chakra with Lava Stone - Abhimantrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/pregnancy-bracelet-red-aventurine-bracelet-abhimantrit-certified-copy?_pos=63&_sid=3f26a1335&_ss=r",
        }, 
    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Love & Relationship Products & Services  </strong> •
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
