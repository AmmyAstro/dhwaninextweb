"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";
import { IoCall, IoVideocam } from "react-icons/io5";

export default function Jobprob() {

    const lovepro = [
        {
            img: "/prblm/jobbrace.jpg",
            name: "Job Bracelets",
            href: "https://shop.dhwaniastro.com/collections/education-job-career",
        },
        {
            img: "/prblm/jobpen.jpg",
            name: "Job Pendants",
            href: "/homepage/jobprob/jobpendant",
        },

        {
            img: "/prblm/jobgem.jpeg",
            name: "Job Gemstones",
            href:"https://shop.dhwaniastro.com/collections/citrine",
        },

        {
            name: "Yantras & Pyramids for Job ",
            img: "/prblm/jobyan.jpg",
            href:"/homepage/jobprob/jobyantra",
        },

        {
            name: "Bracelet & Pendant Job Combo ",
            img: "/prblm/jobcomb.jpg",
            href : "/homepage/jobprob/jobcombo",
        },
        {
            name: "Job Ring ",
            img: "/prblm/eduring.jpg",
            href : "/homepage/jobprob/jobring",
        },
        {
            name: "Job Crystal Tree ",
            img: "/prblm/jobtree1.jpeg",
            href : "/homepage/jobprob/jobtree",
        },
        {
            name: "Job Crystal Idols ",
            img: "/prblm/cq2.jpg",
            href : "/homepage/jobprob/jobidol",
        },
   

    ]
    const luvpujaarr = [
        {
            srcc: "/prblm/jobp1.jpg",
            nm: "Career Problem Puja & Remedy: Achieve Job and Career S...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/education-job-career-1/products/career-problem-puja-remedy-achieve-job-and-career-success-with-career-issue-rituals",
        },
        {
            srcc: "/prblm/jobp2.jpg",
            nm: "Bhuvaneshwari Mahavidya Puja & Remedy: Unlock All Ty...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/education-job-career-1/products/bhuvaneshwari-mahavidya-puja-remedy-unlock-all-types-of-successes-with-divine-blessings",
        },
        {
            srcc: "/prblm/jobp3.jpg",
            nm: "Lagna Dosha Nirvaran Puja & Yajna: For Resolving Issue...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/education-job-career-1/products/lagna-dosha-nirvaran-puja-yajna-for-resolving-issues-related-to-the-lagna-ascendant-especially-if-it-causes-delay-in-marriage-or-career-progress",
        },
        {
            srcc: "/prblm/jobp4.jpg",
            nm: "Group E-Puja: Saraswati Homam with 108 Beej Ma...",
            old: "799",
            pr: "1,199",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/group-e-puja-saraswati-homam-with-108-beej-mantra-jap-on-basant-panchami?_pos=1&_psq=group&_ss=e&_v=1.0",
        }
    ]
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">

                <div className="consult-love flex flex-col items-center gap-2 ">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1   text-center font-semibold">
                        • Job Related <strong>Upayas by Dhwani Astro</strong> •
                    </h1>

                    <div className="grid grid-cols-5 gap-10 text-black items-center px-5 py-3 shadow-lg border border-red-300 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100">
                        <div className="flex items-center justify-center">
                            <Image src={"/prblm/jobb.jpeg"} alt="love image" height={100} width={100} className="rounded-lg w-40 h-auto"/>
                        </div>
                        <div className="flex-flex-col gap-2 items-center col-span-3">
                            <h5 className="text-xl font-semibold">Job Related Consultation</h5>
                            <span className="text-base font-bold"> ₹2,511.00 – ₹4,111.00</span>
                            <div className="flex flex-col gap-1 text-sm">
                                <h6 className="text-base font-semibold pt-2">When & Why you need to seek Love Consultation : </h6>
                                <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                    <li><u><i>Prolonged Job Instability or Unemployment : </i></u>If Saturn (Shani) or Rahu is negatively placed in the 10th house (career house),
                                        it can delay job opportunities or create instability in the profession. Consultation helps identify remedies.</li>
                                    <li><u><i>Frequent Job Changes or Lack of Growth :</i> </u>Malefic influence on the 6th or 10th house can cause frequent job switches,
                                        poor workplace relations, or stagnation in promotions. Astrology helps find favorable periods and career alignment.</li>
                                    <li><u><i>Confusion About Career Direction : </i></u>When Mercury (Budh) is weak or afflicted, it may lead to indecisiveness or
                                        poor communication skills affecting job performance. A consultation reveals strengths through the birth chart.</li>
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
                        • Dhwani Astro <strong>Job Related Products & Services </strong> •
                    </h1>

                    <div className="love-product-new grid md:grid-cols-4 grid-cols-3  gap-4">
                        {lovepro.map((lp, index) => (
                            <Link href={{
                                pathname: lp.href,
                                query: { slug: lp.slug },
                            }} key={index} target="-" className="free_store_pro-home  w-auto h-70" >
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
                        • Dhwani Astro <strong>Puja & Havans for Job </strong> •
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
