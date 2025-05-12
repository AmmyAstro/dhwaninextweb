"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Moneyidols() {

    const luvpujaarr = [
        {
            srcc: "/prblm/monbr1.jpeg",
            nm: "Feng shui Money Magnet coin (Pack Of 5) - Abhim..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-feng-shui-money-magnet-abhimantrit-certified?_pos=20&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/monbr2.jpeg",
            nm: "Money Attract Brass Turtle Feng Shui (H-3cm, ..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/money-attract-brass-turtle-feng-shui-abhimantrit-certified?_pos=23&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/monbr3.jpg",
            nm: "Brass Laughing Buddha with Bowl & Bag - Abhi..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/brass-standing-laughing-buddha-abhimantrit?_pos=44&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/monbr4.jpg",
            nm: "Brass Shagun Chakra Kuber Diya - Abhimantrit ",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/brass-shagun-chakra-kuber-diya-abhimantrit?_pos=45&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/monbr5.jpeg",
            nm: "Money Magnet Kuber Idol (H-3Inch) 300g Pure Bra..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/money-magnet-kuber-idol-pure-brass?_pos=27&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/monbr6.jpg",
            nm: "Brass Lord Kuber Idol – Abhimantrit..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/brass-shree-kuber-ji-statue-abhimantrit?_pos=30&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/monbr7.jpg",
            nm: "Brass Lakshmi Ji Idol - Abhimantrit..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/premium-maha-laxmi-yantra-abhimantrit-certified?_pos=54&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/monbr8.jpg",
            nm: "Brass Shree Kuber Maharaj Statue - Abhimantrit..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/premium-maha-kuber-yantra-abhimantrit-certified?_pos=55&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/monbr9.jpg",
            nm: "Pure Brass Maa Annapurna Statue - Abhimantri..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/brass-maa-annapurna-statue-abhimantrit?_pos=38&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/monbr10.jpg",
            nm: "Brass Tirupati Balaji Statue - Abhimantrit..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/brass-tirupati-balaji-statue-abhimantrit-1?_pos=39&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/monbr11.jpg",
            nm: "Brass Laughing Buddha Holding a Gold Ingot..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/pure-brass-laughing-buddha-statue-abhimantrit?_pos=40&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/brass1.jpg",
            nm: "Pure Brass Vastu Elephant Statue - Abhimantrit",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/brass-elephant-statue-abhimantrit?_pos=2&_sid=ade20374c&_ss=r",
        },
        {
            srcc: "/prblm/brass2.jpeg",
            nm: "Pyrite Turtle - Abhimantrit & Certified",
            old: "₹ 1,399 ",
            pr: "₹ 1,099 ",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/pyrite-turtle-abhimantrit-certified?_pos=2&_sid=3d1f8db5a&_ss=r",
        },
        {
            srcc: "/prblm/brass4.jpg",
            nm: "Brass Horse Idol - Abhimantrit",
            old: "₹ 1,399 ",
            pr: "₹ 1,099 ",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/vastu-1/products/pure-brass-horse-statue-abhimantrit",
        },
        {
            srcc: "/prblm/brass5.jpg",
            nm: "Brass Owl - Abhimantrit",
            old: "₹ 1,399 ",
            pr: "₹ 1,099 ",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/vastu-1/products/pure-brass-owl-abhimantrit",
        },
        {
            srcc: "/prblm/brass6.jpg",
            nm: "Brass Fish Sculpture - Abhimantrit",
            old: "₹ 1,399 ",
            pr: "₹ 1,099 ",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/vastu-1/products/pure-brass-fish-sculpture-abhimantrit",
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
            srcc: "/prblm/brass11.jpg",
            nm: "Pure Brass Vastu Elephant Statue - Abhimantrit",
            old: "₹ 5,699",
            pr: "₹ 2,699",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/vastu-1/products/brass-elephant-statue-abhimantrit",
        }, 
        {
            srcc: "/prblm/brass12.jpg",
            nm: "Brass Bullock Cart With Double Bull - Abhimantrit",
            old: "₹ 5,699",
            pr: "₹ 2,699",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/vastu-1/products/pure-brass-bullock-cart-with-double-bull-abhimantrit",
        }, 
    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong> Money Brass Idols  </strong> •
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
