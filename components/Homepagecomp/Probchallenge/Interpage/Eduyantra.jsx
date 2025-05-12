"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Eduyantra() {

    const luvpujaarr = [
        {
            srcc: "/prblm/cq1.jpg",
            nm: "Natural Stone Clear Quartz Shriyantra (4cm) - Abhimantrit",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-stone-clear-quartz-shriyantra4cm-abhimantrit?_pos=19&_sid=73ae549f9&_ss=r",
        },
        {
            srcc: "/prblm/pyra4.jpg",
            nm: "Yellow Citrine Pyramid - Abhimantrit",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/yellow-citrine-pyramid-abhimantrit?pr_prod_strat=e5_desc&pr_rec_id=2908aabea&pr_rec_pid=8821495791834&pr_ref_pid=8260240376026&pr_seq=uniform",
        },
        {
            srcc: "/prblm/jobyan.jpg",
            nm: " Tara Pujan Yantra (Helps Fulfill Wishes, Improve Career & Boost Business) - Abhimantrit",
            old: "₹ 2,199",
            pr: "₹ 1,299",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/education-job-career-1/products/3d-brass-tara-pujan-yantra-abhimantrit?slug=",
        },
        {
            srcc: "/prblm/pyra6.jpg",
            nm: "Yellow Citrine Pyramid - Abhimantrit",
            old: "₹ 2,199",
            pr: "₹ 1,299",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/yellow-citrine-pyramid-abhimantrit?_pos=4&_sid=9762bfd23&_ss=r",
        },
        {
            srcc: "/prblm/pyra7.jpg",
            nm: "Citrine Pyramid - Abhimantrit",
            old: "₹ 2,199",
            pr: "₹ 1,299",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/citrine-pyramid-abhimantrit?_pos=2&_sid=9762bfd23&_ss=r",
        },
        {
            srcc: "/prblm/brass6.jpg",
            nm: "Brass Fish Sculpture - Abhimantrit",
            old: "₹ 1,399 ",
            pr: "₹ 1,099 ",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/vastu-1/products/pure-brass-fish-sculpture-abhimantrit",
        },

    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Education Yantras & Pyramids  </strong> •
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
