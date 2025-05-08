"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";
import { IoCall, IoVideocam } from "react-icons/io5";

export default function Healthprob() {

    const lovepro = [
        {
            img: "/prblm/healp1.png",
            name: "Health Bracelets",
            href: "https://shop.dhwaniastro.com/collections/health-well-being",
        },
        {
            img: "/prblm/healp2.jpg",
            name: "Health Pendants",
            href: "/homepage/health/healthpendant",
        },
        {
            img: "/prblm/healp3.jpeg",
            name: "Health Gemstones",
            href:"https://shop.dhwaniastro.com/collections/amethyst",
        },
  
        {
            name: " Health & Well Being Combo ",
            img: "/prblm/healcomb.jpg",
            href:"/homepage/health/healcombo",

        },
        {
            name: " Health Jadi Booti ",
            img: "/prblm/healjad.jpg",
            href:"https://shop.dhwaniastro.com/collections/roots",
        },
        {
            name: "Health Ring ",
            img: "/prblm/ring2.jpg",
            href : "/homepage/health/healthring",
        },
        {
            name: "Health Pyramid & Yantras ",
            img: "/prblm/pyra3.jpg",
            href : "/homepage/health/healthpyra",
        },
        {
            name: "Health Crystal Tree ",
            img: "/prblm/tree4.jpg",
            href : "/homepage/health/healthtree",
        },
   
    ]
    const luvpujaarr = [
        {
            srcc: "/prblm/healthp1.jpg",
            nm: "Health Problems Puja & Yajna For Health Issues...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
        },
        {
            srcc: "/prblm/healthp2.jpg",
            nm: "Mrit Sanjeevani Puja & Yajna: For Health Recov...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
        },
        {
            srcc: "/prblm/healthp3.jpg",
            nm: " Laghu Rudra Puja & Yajna: For Health, Wealth...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
        },
        {
            srcc: "/prblm/healthp4.jpg",
            nm: "Rudra Homam & Yajna: To Remove Health Issu...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
        },
        {
            srcc: "/prblm/healthp5.jpg",
            nm: "  Vaidyanath Puja & Yajna: Invoke Health and He...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
        },
        {
            srcc: "/prblm/healthp6.jpg",
            nm: " Mahamrityunjaya Puja & Yajna For Conquering ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
        },
        {
            srcc: "/prblm/healthp7.jpg",
            nm: " Shitala Mata Puja & Yajna: For Protection Again ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
        },
        {
            srcc: "/prblm/healthp8.jpg",
            nm: " Arogya Lakshmi Puja & Yajna: For Good Health ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
        },
        {
            srcc: "/prblm/healthp9.jpg",
            nm: "Surya Puja & Yajna For The Removal Of Surya  ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
        },
   
    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="consult-love flex flex-col items-center gap-2 ">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1   text-center font-semibold">
                        • Health Related  <strong>Upayas by Dhwani Astro</strong> •
                    </h1>

                    <div className="grid grid-cols-5 gap-10 text-black items-center px-5 py-3 shadow-lg border border-red-300 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100">
                        <div className="flex items-center justify-center">
                            <Image src={"/prblm/healthpr.jpeg"} alt="love image" height={100} width={100} className="rounded-lg w-40 h-auto" />
                        </div>
                        <div className="flex-flex-col gap-2 items-center col-span-3">
                            <h5 className="text-xl font-semibold">Health Related Consultation</h5>
                            <span className="text-base font-bold"> ₹2,511.00 – ₹4,111.00</span>
                            <div className="flex flex-col gap-1 text-sm">
                                <h6 className="text-base font-semibold pt-2">When & Why you need to seek Health Consultation : </h6>
                                <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                    <li><u><i>Frequent Illness or Chronic Health Issues : </i></u>A weak or afflicted 6th house (house of disease) or negative influence of Saturn, Rahu, or Ketu can cause recurring or long-term health problems. An astrological consultation helps uncover the root planetary causes.</li>
                                    <li><u><i>Unexplained or Misdiagnosed Symptoms :</i> </u>If health issues persist without medical clarity, planetary afflictions (especially involving the Moon or 8th house) may be influencing emotional, mental, or hidden disorders.</li>
                                    <li><u><i>Concern About Hereditary or Sudden Illnesses : </i></u>The 8th house rules chronic and inherited diseases. Malefic placements or bad dashas can indicate risks that astrology can help foresee and mitigate with proper remedies.</li>
                                </ul>
                            </div>

                        </div>

                        <div className="grid grid-cols-1 gap-5">
                            <button
                                // onClick={handleNextClick}
                                className=" flex items-center gap-2  next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                            > <IoCall className="text-2xl" />

                                <span className='text-xs md:text-sm'>Book your Audio <br /> consultation</span>
                            </button>
                            <button
                                // onClick={handleNextClick}
                                className="flex items-center gap-2 next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                            ><IoVideocam className="text-2xl" />

                                <span className='text-xs md:text-sm'>Book your Video <br /> consultation </span>
                            </button></div>

                    </div>
                </div>



                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Health Related Products & Services </strong> •
                    </h1>
                    <div className="love-product-new grid md:grid-cols-4 grid-cols-3  gap-4">
                        {lovepro.map((lp, index) => (
                            <Link href={lp.href}
                             key={index} target="-" className="free_store_pro-home  w-auto h-70" >
                                <Image className="store-img-home"
                                    src={lp.img} unoptimized
                                    height={120} width={120} loading="lazy" alt="Personalized services" />
                                <div className="flex items-center justify-center absolute bottom-2 w-[100%] left-0">
                                    <h3 className="prblm-txt w-[90%] rounded-full border justify-self-center self-center  place-self-center text-xs sm:text-sm ">
                                        {lp.name}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                        ;
                    </div>
                </div>


                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Puja & Havans for Health & Wellness </strong> •
                    </h1>
                    <div className="love-product-new grid grid-cols-4 gap-4">
                        {luvpujaarr.map((luvpuj, index) => (
                            <Link key={index} href={"#"} className="max-w-xs rounded-xl overflow-hidden  bg-white">
                                <div className="relative rounded-lg overflow-hidden w-full h-64">
                                    <Image
                                        src={luvpuj.srcc}
                                        alt="Puja for Relationship Problems"
                                        fill
                                        className="object-cover" />
                                </div>
                                <div className="p-2">
                                    <h3 className="text-sm font-medium text-gray-800 truncate">
                                        {luvpuj.nm}
                                    </h3>
                                    <div className="mt-1 flex items-center space-x-2">
                                        <span className="line-through text-gray-400 text-sm">{luvpuj.old}</span>
                                        <span className="text-lg font-semibold text-black">{luvpuj.pr}</span>
                                        <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-2 py-0.5 rounded">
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
