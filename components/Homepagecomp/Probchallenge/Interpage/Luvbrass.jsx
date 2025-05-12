"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Luvbrass() {

    const luvpujaarr = [
        {
            srcc: "/prblm/brass3.jpg",
            nm: "Brass Duck Pair Statue - Abhimantrit",
            old: "₹ 4,199",
            pr: "₹ 3,399",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/brass-duck-pair-statue-abhimantrit?_pos=1&_sid=45250bd15&_ss=r",
        },
        {
            srcc: "/prblm/crystal9.jpg",
            nm: "Rose Quartz Crystal Elephant - Natural",
            old: "₹ 1,499",
            pr: "₹ 1,499",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/rose-quartz-crystal-elephant-natural?_pos=2&_sid=1f84749fd&_ss=r",
        },
        {
            srcc: "/prblm/crystal11.jpg",
            nm: "Rose Quartz Stone Angel (3.5cm) - Abhimantrit",
            old: "₹ 1,999",
            pr: "₹ 1,499",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/rose-quartz-stone-angel-abhimantrit?_pos=4&_sid=1f84749fd&_ss=r",
        },
        {
            srcc: "/prblm/crystal12.png",
            nm: "Rose Quartz Angel Crystal Pendant - Abhimantrit & Certified ",
            old: "₹ 1,099 ",
            pr: "₹  799",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/rose-quartz-crystal-pendant-abhimantrit-certified?_pos=9&_sid=1f84749fd&_ss=r",
        },
        {
            srcc: "/prblm/crystal13.jpg",
            nm: "Rose Quartz Crystal Painted Elephant - Natural",
            old: "₹ 2,499",
            pr: "₹ 1,499",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/rose-quartz-crystal-elephant-natural-copy?_pos=11&_sid=1f84749fd&_ss=r",
        },

        {
            srcc: "/prblm/crystal14.jpg",
            nm: "Rose Quartz Nandi(4Cm) - Abhimantrit",
            old: "₹ 2,699 ",
            pr: "₹ 1,499",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-rose-quartz-nandi-abhimantrit?_pos=13&_sid=1f84749fd&_ss=r",
        },
        {
            srcc: "/prblm/crystal15.jpg",
            nm: "Rose Quartz Swan (Pack Of 2) - Abhimantrit & Certified",
            old: "₹ 2,499 ",
            pr: "₹ 1,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-rose-quartz-swan-abhimantrit-certified?_pos=33&_sid=8fce81d15&_ss=r",
        },
        {
            srcc: "/prblm/crystal16.jpeg",
            nm: "Rose Quartz Tumble (Reiki Symbol) Pack of 5 - Abhimantrit & Certified",
            old: "₹ 1,399 ",
            pr: "₹ 1,099 ",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-rose-quartz-tumble-reiki-symbol-abhimantrit-certified?_pos=37&_sid=80ee8c986&_ss=r",
        },
        {
            srcc: "/prblm/brass7.jpeg",
            nm: "Brass Parrot Multi Colour with Stone Work - Abhimantrit",
            old: "₹ 1,399 ",
            pr: "₹ 1,099 ",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/vastu-1/products/brass-parrot-multi-colour-with-stone-work-abhimantrit",
        },
     
    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong> Love Crystal Idols  </strong> •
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
