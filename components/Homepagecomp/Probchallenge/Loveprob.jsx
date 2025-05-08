"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";
import { IoCall, IoVideocam } from "react-icons/io5";

export default function Loveproblem() {

    const lovepro = [
        {
            img: "/prblm/lovebrace.jpg",
            name: "Love Bracelets",
            href: "https://shop.dhwaniastro.com/collections/love-relationship-marriage",
        },
        {
            img: "/prblm/lovepen.jpg",
            name: "Love Charms & Pendants",
            href: "https://shop.dhwaniastro.com/collections/love-relationship",
        },
 
        {
            img: "/prblm/luvrose.jpeg",
            name: "Love Gemstones",
            href:"https://shop.dhwaniastro.com/collections/rose-quartz",
        },
     
        {
            name: "Yantras & Pyramids for Love ",
            img: "/prblm/lovepyra.png",   
            href:"/homepage/problemLove/luvpyra",      
        },
        {
            name: "Love Crystal Tree ",
            img: "/prblm/crystaltree.jpeg",   
            href:"https://shop.dhwaniastro.com/collections/crystal-tree/products/improve-love-relationship-emotional-connection-rose-quartz-tree-abhimantrit",      
        },
        {
            name: "Bracelet & Pendant Love Combo ",
            img: "/prblm/luvbrccm.jpg",  
            href:"/homepage/problemLove/luvcombo",       
        },
        {
            name: "Love Ring ",
            img: "/prblm/eduring.jpg",
            href : "/homepage/problemLove/luvring",
        },
        {
            name: "Love Healing Oil ",
            img: "/prblm/luvim1.png",
            href : "https://shop.dhwaniastro.com/collections/healing-oil/products/love-and-relationship-healing-oil-abhimantrit",
        },
        {
            name: "Love Zibu Stones ",
            img: "/prblm/jibumain.png",
            href : "/homepage/problemLove/luvzibu",
        },
        {
            name: "Love Crystals & Brass Idols ",
            img: "/prblm/brass3.jpg",
            href : "/homepage/problemLove/luvbrass",
        },

    ]
    const luvpujaarr = [
        {
            srcc: "/prblm/love17.jpg",
            nm: "Puja & Remedy for Relationship Problems: Rem...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            hreff:"https://shop.dhwaniastro.com/products/puja-remedy-for-relationship-problems-removing-obstacles-to-harmony?_pos=23&_sid=4f85f4d7e&_ss=r",
        },

        {
            srcc: "/prblm/love19.jpg",
            nm: "Vashikaran Puja & Yajna: Controlling Love & Rel...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            hreff:"https://shop.dhwaniastro.com/products/vaishikaran-puja-for-controlling-love-relationships-powerful-love-vashikaran-rituals?_pos=16&_sid=4f85f4d7e&_ss=r",
        },
        {
            srcc: "/prblm/love20.jpg",
            nm: "Love Vashikaran Puja & Yanja: Bring Back Lost Lov...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            hreff:"https://shop.dhwaniastro.com/products/love-vashikaran-puja-yanja-bring-back-lost-love-with-powerful-rituals?_pos=1&_sid=05296fcd5&_ss=r&variant=45949232742618",
        }
    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="consult-love flex flex-col items-center gap-2 ">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1   text-center font-semibold">
                        • Love & Relationship  <strong>Related Upayas by Dhwani Astro</strong> •
                    </h1>

                    <div className="grid grid-cols-5 gap-10 text-black items-center px-5 py-3 shadow-lg border border-red-300 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100">
                        <div className="flex items-center justify-center">
                            <Image src={"/prblm/love1.jpeg"} alt="love image" height={100} width={100} className="rounded-lg w-40 h-auto" />
                        </div>
                        <div className="flex-flex-col gap-2 items-center col-span-3">
                            <h5 className="text-xl font-semibold">Love & Relationship Related Consultation</h5>
                            <span className="text-base font-bold"> ₹2,511.00 – ₹4,111.00</span>
                            <div className="flex flex-col gap-1 text-sm">
                                <h6 className="text-base font-semibold pt-2">When & Why you need to seek Love Consultation : </h6>
                                <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                    <li><u><i>During Dasha or Transit of Relationship-Significant Planets : </i></u>Major life changes in love often occur during the Mahadasha
                                        (planetary period) or transit of Venus, Moon, or
                                        the 7th lord. Consulting an astrologer during these periods helps you align decisions with favorable planetary energies.</li>
                                    <li><u><i>When Facing Repeated Breakups or Emotional Stress :</i> </u>If you're experiencing patterns like repeated heartbreaks or
                                        emotional instability in relationships, an astrologer can analyze your birth chart for karmic patterns or doshas
                                        (like Mangal Dosha) affecting your love life.</li>
                                    <li><u><i>Before Making a Big Commitment (like Marriage) : </i></u>Comparing horoscopes through kundali matching ensures
                                        long-term compatibility in love, emotional understanding, and family harmony.
                                        This is especially important in Vedic traditions before engagement or marriage.</li>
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
                        • Dhwani Astro <strong>Love & Relationship Products & Services </strong> •
                    </h1>

                    <div className="love-product-new grid md:grid-cols-4 grid-cols-3  gap-4">
                        {lovepro.map((lp, index) => (
                            <Link href={{
                                pathname: lp.href,
                                query: { slug: lp.slug }, 
                            }}  key={index} target="-" className="free_store_pro-home  w-auto h-70" >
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
                        • Dhwani Astro <strong>Puja & Havans for Love & Relationship </strong> •
                    </h1>
                    <div className="love-product-new grid grid-cols-4 gap-4">
                        {luvpujaarr.map((luvpuj, index) => (
                            <Link key={index} href={luvpuj.hreff} target="-" className="max-w-xs rounded-xl overflow-hidden  bg-white">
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
