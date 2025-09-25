import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useScrollZoom from "@/app/Hooks/scrollZoom";

const kundliother = [
    {
        id: 0,
        name: "Match Making",
        src: "/ds-img/kuoth1.png",
        link: "/doubleform", slug: "kundlislug"
    },
    {
        id: 1,
        name: "Kundli ",
        src: "/ds-img/kuoth2.png",
        link: "/inKundli", slug: ""

    },
    {
        id: 2,
        name: "Yog",
        src: "/ds-img/kuoth3.png",
          link: "/formpage", slug: "yogdasha"

    },
    {
        id: 3,
        name: "Doshas",
        src: "/ds-img/kuoth4.png",
        link: "/formpage", slug: "doshas"

    },

];

export default function Kundlioth() {
    useScrollZoom(".head-wrap")
    return (
        <section>
            <div className=" md:p-3 p-2 flex flex-col gap-3">
                <div className="  items-center grid grid-cols-3 md:grid-cols-4  justify-start gap-3 md:gap-5">
                    {kundliother.map((kuoth, index) => (
                        <Link key={index}      href={{
                                    pathname: kuoth.link,
                                    query: { slug: kuoth.slug },
                                }} className="head-wrap rounded-2xl kundli-other-item  ">
                            <div className="  flex flex-col items-center justify-center gap-3">
                                <Image src={kuoth.src} height={40} width={40} alt="kundli images" className="kunoth-img" />
                                <div className="w-full rounded-full py-1 text-[#000] bg-white text-center text-xs">
                                    {kuoth.name}
                                </div>
                            </div>
                        </Link>
                    ))}


                </div>
            </div>
        </section>
    );
}
