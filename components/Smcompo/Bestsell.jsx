'use client';
import useScrollZoom from "@/app/Hooks/scrollZoom";
import { link } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";

const bestsell = [
    {
        id: 0,
        name: "Pendant",
        src: "/ds-img/machpennd.jpg",
        link: "https://shop.dhwaniastro.com/collections/pendants",
    },
    {
        id: 1,
        name: "Kada",
        src: "/ds-img/kada.jpg",
        link: "https://shop.dhwaniastro.com/collections/kada",
    },
    {
        id: 2,
        name: "Bracelet",
        src: "/ds-img/Business.png",
        link: "https://shop.dhwaniastro.com/collections/bracelets",
    },
    {
        id: 3,
        name: "Divine Mala",
        src: "/ds-img/dmala.jpg",
        link: "https://shop.dhwaniastro.com/collections/mala",
    },

];

export default function Bestsell() {
    useScrollZoom(".head-wrap")
    return (
        <section className="w-full">
            <div className="side-pop p-3 flex flex-col gap-3 border-1 border-gray-200 shadow-lg rounded-2xl">
                <span className="text-[#000] text-center font-semibold text-xl"> Shop Best Sellers At Shopify</span>
                <div className="pop-imgs  grid grid-cols-2 justify-between gap-3">
                    {bestsell.map((bestsell, index) => (
                        <Link href={bestsell.link} key={index} className="head-wrap cursor-pointer pop-img-txt  gap-1 flex flex-col items-center justify-center">
                            <Image
                                alt="best seller image "
                                className="kundli-imgs md:w-32 md:h-25 w-35 h-30 rounded-lg shadow-lg object-cover"
                                loading="lazy"
                                width={50}
                                height={50}
                                unoptimized
                                src={bestsell.src} />
                            <span className="text-[#000] text-center font-semibold text-xs"> {bestsell.name}</span>
                        </Link>
                    ))}


                </div>
            </div>
        </section>
    );
}
