"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Moneypyra() {

    const luvpujaarr = [
        {
            srcc: "/prblm/moneypyra.png",
            nm: "Money Magnet Pyramid - Abhimantrit...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/money-magnet-pyramid-abhimantrit-1?_pos=3&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/moneypyra2.jpeg",
            nm: "Money Magnet Pro Pyramid - Abhimantrit..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/money-magnet-pyramid-abhimantrit?_pos=5&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/moneypyra3.jpg",
            nm: "Shri Yantra (Attracts & Protects Your Money and ..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/3d-brass-shri-yantra-abhimantrit?_pos=11&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/moneypyra4.jpg",
            nm: "Kuber Yantra (Helps with Debts & Saving Money..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/3d-brass-kuber-yantra-abhimantrit?_pos=13&_sid=e3cf3dd65&_ss=r",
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
            srcc: "/prblm/moneypyra5.jpg",
            nm: "Laxmi & Vishnu with Pyrite Pyramid - Abhimant..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/pyrite-pyramid-abhimantrit?_pos=29&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/moneyyan1.png",
            nm: "Black Agate Shri Kuber Yantra - Abhimantrit..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/black-agate-shri-kuber-yantra-abhimantrit?_pos=34&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/moneyyan2.png",
            nm: "Selenite Maha Laxmi Yantra - 11000 Beej Mantro..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/premium-maha-laxmi-yantra-abhimantrit-certified?_pos=54&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/moneyyan3.png",
            nm: "Selenite Maha Kuber Yantra - Abhimantrit..",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/premium-maha-kuber-yantra-abhimantrit-certified?_pos=55&_sid=e3cf3dd65&_ss=r",
        },
        {
            srcc: "/prblm/pyramid1.png",
            nm: "Pyrite Pyramid - Abhimantrit",
            old: "₹ 1,399",
            pr: "₹ 1,199",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/pyrite-pyramid-abhimantrit-1?_pos=38&_sid=c0ec56f31&_ss=r",
        },
        {
            srcc: "/prblm/plate1.jpg",
            nm: "Pyrite Mahalaxmi Plate - Abhimantrit",
            old: "₹ 2,2999",
            pr: "₹ 1,899",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/pyrite/products/pyrite-mahalaxmi-plate-abhimantrit",
        },
        {
            srcc: "/prblm/pyramid2.jpg",
            nm: "Green Aventurine Pyramid - Abhimantrit",
            old: "₹ 1,699 ",
            pr: "₹ 1,299",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/pyrite/products/green-aventurine-pyramid-abhimantrir-certified",
        },
        {
            srcc: "/prblm/plate2.jpg",
            nm: "Pyrite Shri Yantra Plate - Abhimantrit",
            old: "₹ 2,299 ",
            pr: "₹ 1,899",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/pyrite/products/pyrite-shri-yantra-plate-abhimantrit",
        },
        {
            srcc: "/prblm/yantra1.png",
            nm: "Kuber Yantra - Abhimantrit",
            old: "₹ 2,199",
            pr: "₹ 1,299",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/abundance-wealth-business-1/products/kuber-yantra-abhimantrit",
        },
        {
            srcc: "/prblm/yantra2.jpg",
            nm: "Premium Kailash Dhan Raksha Yantra - Abhimantrit",
            old: "₹ 2,199",
            pr: "₹ 1,299",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/abundance-wealth-business-1/products/premium-kailash-dhan-raksha-yantra-abhimantrit-certified",
        },


    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong> Money Realted Pyramids  </strong> •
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
