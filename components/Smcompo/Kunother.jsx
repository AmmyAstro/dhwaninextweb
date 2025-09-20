'use client';
import useScrollZoom from "@/app/Hooks/scrollZoom";
import Image from "next/image";
import Link from "next/link";

const kuother = [
    {
        id: 0,
        name: "Dosha",
        src: "/ds-img/k1.png",
        link: "/homepage/inKundli/getKundlipage/doshakundli"
    },
    {
        id: 1,
        name: "Kalsharp",
        src: "/ds-img/k7.png",
        link: "/homepage/inKundli"
    },
    {
        id: 2,
        name: "Sadhe Sati",
        src: "/ds-img/k11.png",
        link: "/homepage/inKundli"
    },
    {
        id: 3,
        name: "Gemstone Report",
        src: "/ds-img/gemstone.png",
        link: "/homepage/inKundli"
    },
    {
        id: 4,
        name: "Nakshatra",
        src: "/ds-img/nak.jpg",
        link: "/homepage/inKundli"
    },
    {
        id: 5,
        name: "Numerology",
        src: "/ds-img/num.webp",
        link: "/homepage/inKundli"
    },
];

export default function Kundliother() {
useScrollZoom(".head-wrap");
    return (
        <section className="w-full">
            <div className="side-pop lg:p-3 py-2 flex flex-col gap-3 border-2 rounded-lg">
                <span className="text-[#000] text-center font-semibold text-xl"> Kundli and Astrology Services</span>
                <div className="grid grid-cols-2 gap-2 p-2">
                    {kuother.map((kuot, index) => (
                        <Link key={index} href={kuot.link} className="head-wrap p-3 border flex flex-col items-center gap-2 justify-center border-b-gray-600 rounded-lg">
                            <Image src={kuot.src} width={100} height={100} className="w-13 h-13 rounded-full" alt="kundli images" />
                            <h5 className="text-[#000] text-xs font-semibold text-center">{kuot.name}</h5>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
