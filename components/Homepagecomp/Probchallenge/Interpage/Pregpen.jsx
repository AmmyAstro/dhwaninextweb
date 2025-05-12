"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";

export default function Pregpen() {

    const luvpujaarr = [
        {
            srcc: "/prblm/edupen.jpeg",
            nm: "Natural Citrine Crystal Pendant for Success ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-citrine-rapping-stone-pendant-abhimantrit-certified?_pos=20&_sid=63bcaeb60&_ss=r",
        },
        {
            srcc: "/prblm/heali1.jpg",
            nm: "Carnelian Heart Pendant - Abhimantrit & Certif ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/carnelian-heart-pendant-abhimantrit-certified?_pos=160&_sid=4903358c6&_ss=r",
        },
        {
            srcc: "/prblm/heali2.jpg",
            nm: "Attract Luck, Enhance Intuition, Improve Health &...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/amethyst-crystal-pendant-certified?_pos=11&_sid=4903358c6&_ss=r",
        },
        {
            srcc: "/prblm/pendant4.png",
            nm: "Natural Firoza Pendant - Abhimantrit & Certified",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/turquoise/products/firoza-pendant-abhimantrit-certified",
        },
        {
            srcc: "/prblm/heali3.jpg",
            nm: "Attract Luck, Enhance Intuition, Improve Health...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/natural-amythest-pencil-pendant-abhimantrit-certified?_pos=24&_sid=6c9c41de4&_ss=r",
        },
        {
            srcc: "/prblm/heali4.jpg",
            nm: "Hanuman Ji Tulsi Kanthi Mala - Abhimantrit...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/hanuman-ji-tulsi-mala-abhimantrit-certified?_pos=27&_sid=6c9c41de4&_ss=r",
        },
        {
            srcc: "/prblm/heali5.jpeg",
            nm: "Helps Purify Blood, Lungs, Liver and Heart: Car...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/purifies-blood-lungs-liver-and-heart-carnelian-wrapping-pendant-abhimantrit-certified?_pos=37&_sid=6c9c41de4&_ss=r",
        },
        {
            srcc: "/prblm/heali6.jpg",
            nm: "Spiritual Cleansing & Purification: Selenite Seven...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/spiritual-cleansing-purification-selenite-seven-chakra-pendant-abhimantrit-certified?_pos=92&_sid=6c9c41de4&_ss=r",
        },
        {
            srcc: "/prblm/heali7.jpg",
            nm: "Removes Depression, Anger & Anxiety: Clear Q...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/seven-chakra-pendant-clear-quartz-stone-abhimantrit-certified?_pos=80&_sid=6c9c41de4&_ss=r",
        },
        {
            srcc: "/prblm/heali8.jpg",
            nm: "Remove Psychic Smog from Your Aura: Black...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/seven-chakra-pendant-black-obsidian-stone-abhimantrit-certified?_pos=99&_sid=aec884dc5&_ss=r",
        },



    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Pregnancy Related Pendants  </strong> •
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
