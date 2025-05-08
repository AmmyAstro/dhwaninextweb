"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";
import { IoCall, IoVideocam } from "react-icons/io5";

export default function Moneyprob() {

    const lovepro = [
        {
            img: "/prblm/moneybrace.jpg",
            name: "Money Bracelets",
            href: "https://shop.dhwaniastro.com/collections/abundance-wealth-business",
        },
        {
            img: "/prblm/moneypen.jpg",
            name: "Money Pendants",
            href: "/homepage/moneyprob/moneypen",
        },
        {
            img: "/prblm/moneypy.jpeg",
            name: "Money Gemstones",
            href:"https://shop.dhwaniastro.com/collections/green-aventurine",
        },
        {
            name: "Yantras & Pyramids for Money ",
            img: "/prblm/moneypyra.png",
            href:"/homepage/moneyprob/moneypyra",
        },
        {
            name: "Money Ring ",
            img: "/prblm/eduring.jpg",
            href : "/homepage/moneyprob/moneyring",
        },
        {
            name: " Money & Wealth Combo ",
            img: "/prblm/moneycomb.jpg",
            href:"/homepage/moneyprob/moneycombo",
        },
        {
            name: " Money Brass Idols ",
            img: "/prblm/moneybrass.jpeg",
            href:"/homepage/moneyprob/moneyidol",
        },
        {
            name: "Money Healing Oil ",
            img: "/prblm/moneyoil1.png",
            href : "https://shop.dhwaniastro.com/collections/healing-oil/products/money-attraction-healing-oil-abhimantrit",
        },
        {
            name: "Money Zibu Stones ",
            img: "/prblm/jibumain.png",
            href : "/homepage/moneyprob/moneyzibu",
        },
        {
            name: "Money Crystal Trees ",
            img: "/prblm/jobtree1.jpeg",
            href : "/homepage/moneyprob/moneytree",
        },
        {
            name: "Money Crystal Idols ",
            img: "/prblm/crystal1.jpg",
            href : "/homepage/moneyprob/moneycrystal",
        },
    ]
    const luvpujaarr = [
        {
            srcc: "/prblm/moneyp1.jpg",
            nm: "Mahalakshmi Puja & Remedy: For Resolving Wealt...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
        },
        {
            srcc: "/prblm/moneyp2.jpg",
            nm: "Kanakdhara Puja & Remedy: For Instant Wealth and...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
        },
        {
            srcc: "/prblm/moneyp3.jpg",
            nm: "Kuber Puja & Yajna for Abundance of Wealth & Solving...",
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
                        • Money Related  <strong>Upayas by Dhwani Astro</strong> •
                    </h1>

                    <div className="grid grid-cols-5 gap-10 text-black items-center px-5 py-3 shadow-lg border border-red-300 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100">
                        <div className="flex items-center justify-center">
                            <Image src={"/prblm/moneyy.jpeg"} alt="love image" height={100} width={100} className="rounded-lg w-40 h-auto"/>
                        </div>
                        <div className="flex-flex-col gap-2 items-center col-span-3">
                            <h5 className="text-xl font-semibold">Money Related Consultation</h5>
                            <span className="text-base font-bold"> ₹2,511.00 – ₹4,111.00</span>
                            <div className="flex flex-col gap-1 text-sm">
                                <h6 className="text-base font-semibold pt-2">When & Why you need to seek Money Consultation : </h6>
                                <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                    <li><u><i>Sudden Financial Loss or Instability : </i></u>Malefic planets like Rahu, Ketu, or Saturn in the 2nd (wealth) or 8th (sudden gains/losses) house can lead to unexpected financial troubles. A consultation helps identify causes and suggest remedies.</li>
                                    <li><u><i>Struggle in Saving Money Despite Income :</i> </u>A weak or afflicted 2nd house (house of accumulated wealth) or Venus (planet of luxury and finance) may indicate issues with savings, overspending, or wealth mismanagement.</li>
                                    <li><u><i>Desire to Know Favorable Periods for Investment or Growth : </i></u>An astrologer can guide based on Dasha (planetary period) and transit to determine auspicious times for investing in property, stocks, or starting a new business.</li>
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
                        • Dhwani Astro <strong>Money Related Products & Services </strong> •
                    </h1>

                    <div className="love-product-new grid md:grid-cols-4 grid-cols-3  gap-4">
                        {lovepro.map((lp, index) => (
                            <Link href={ lp.href} key={index} target="-" className="free_store_pro-home  w-auto h-70" >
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
                        • Dhwani Astro <strong>Puja & Havans for Money & Wealth </strong> •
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
