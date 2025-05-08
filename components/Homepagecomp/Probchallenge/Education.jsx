"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";
import { IoCall, IoVideocam } from "react-icons/io5";

export default function Education() {
    const lovepro = [
        {
            img: "/prblm/edubrace.png",
            name: "Education Bracelets",
            href: "https://shop.dhwaniastro.com/collections/education-job-career",
        },   
        {
            img: "/prblm/jobpen.jpg",
            name: "Education Pendants",
            href: "/homepage/jobprob/jobpendant",
        },
        {
            name: " Education Combo ",
            img: "/prblm/educombo.jpg",
            href: "https://shop.dhwaniastro.com/collections/education-job-career-1/products/education-power-trio-education-bracelet-citrine-pendant-tara-pujan-yantra",
        },
        {
            name: " Education Yantra & Pyramid ",
            img: "/prblm/pregyantra.jpg",
            href:"/homepage/education/eduyantra",
        },
        {
            name: " Healing Oil Study ",
            img: "/prblm/eduoil.png",
            href: "https://shop.dhwaniastro.com/products/study-healing-oil-abhimantrirt?_pos=4&_sid=bc11f8aee&_ss=r",
        },
        {
            name: " Education Rings ",
            img: "/prblm/edri.jpg",
            href: "/homepage/education/edurings"
        },
        {
            img: "/prblm/edutower.jpg",
            name: "Education Tower",
            href: "https://shop.dhwaniastro.com/products/education-tower-abhimantrit?_pos=1&_psq=tower&_ss=e&_v=1.0",
        },
        {
            name: "Education Crystal Tree ",
            img: "/prblm/jobtree1.jpeg",
            href : "/homepage/education/jobtree",
        },
        {
            name: "Education Crystal Idols ",
            img: "/prblm/cq2.jpg",
            href : "/homepage/education/jobidol",
        },
    ];
    const luvpujaarr = [
        {
            srcc: "/prblm/edup1.jpg",
            nm: "Education Problems Puja: Achieve IAS & IPS Ex...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/education-job-career-1/products/education-problems-puja-achieve-ias-ips-exam-success-with-powerful-exam-success-rituals",
        },
        {
            srcc: "/prblm/edup2.jpg",
            nm: "Chaturthi Puja & Yajna: Performed to Remove Vi ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/education-job-career-1/products/chaturthi-puja-yajna-performed-to-remove-vighnasobstacles-and-for-smooth-accomplishments-of-personal-and-professional-tasks",
        },
        {
            srcc: "/prblm/edup3.jpg",
            nm: "Saraswati Homam & Yajna: For Improving Lear...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href : "https://shop.dhwaniastro.com/collections/education-job-career-1/products/saraswati-homam-yajna-for-improving-learning-ability-academic-excellency-and-enhancing-skills-and-knowledge",
        },
        {
            srcc: "/prblm/edup4.jpg",
            nm: "Group E-Puja: Saraswati Homam with 108 Beej ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href : "https://shop.dhwaniastro.com/products/group-e-puja-saraswati-homam-with-108-beej-mantra-jap-on-basant-panchami?_pos=1&_psq=Group+E-Puja%3A+Saraswati+Homam+&_ss=e&_v=1.0",
        },
        {
            srcc: "/prblm/jobp1.jpg",
            nm: "Career Problem Puja & Remedy: Achieve Job and Career S...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/education-job-career-1/products/career-problem-puja-remedy-achieve-job-and-career-success-with-career-issue-rituals",
        },
        {
            srcc: "/prblm/jobp3.jpg",
            nm: "Lagna Dosha Nirvaran Puja & Yajna: For Resolving Issue...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/collections/education-job-career-1/products/lagna-dosha-nirvaran-puja-yajna-for-resolving-issues-related-to-the-lagna-ascendant-especially-if-it-causes-delay-in-marriage-or-career-progress",
        },
    ];
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">
                <div className="consult-love flex flex-col items-center gap-2 ">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1   text-center font-semibold">
                        • Education Related <strong>Upayas by Dhwani Astro</strong> •
                    </h1>

                    <div className="grid grid-cols-5 gap-10 text-black items-center px-5 py-3 shadow-lg border border-red-300 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100">
                        <div className="flex items-center justify-center">
                            <Image
                                src={"/prblm/educat.jpeg"}
                                alt="love image"
                                height={100}
                                width={100}
                                className="rounded-lg w-40 h-auto"
                            />
                        </div>
                        <div className="flex-flex-col gap-2 items-center col-span-3">
                            <h5 className="text-xl font-semibold">
                                Education Related Consultation
                            </h5>
                            <span className="text-base font-bold">

                                ₹2,511.00 – ₹4,111.00
                            </span>
                            <div className="flex flex-col gap-1 text-sm">
                                <h6 className="text-base font-semibold pt-2">
                                    When & Why you need to seek Education Consultation :
                                </h6>
                                <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                    <li>
                                        <u>
                                            <i>Lack of Focus, Poor Academic Performance, or Repeated Failures : </i>
                                        </u>
                                        A weak Mercury (planet of intellect) or afflicted 5th house (house of education) can cause concentration issues, low memory retention, or failure in exams. Astrology identifies these blocks and offers remedies.
                                    </li>
                                    <li>
                                        <u>
                                            <i>Confusion About the Right Career Path or Education Stream : </i>
                                        </u>
                                        When the native is unsure about choosing between arts, science, commerce, or technical fields, the placement of Jupiter, Mercury, and the 10th house can guide educational direction.
                                    </li>
                                    <li>
                                        <u>
                                            <i>
                                                Delays or Obstacles in Higher Studies or Foreign Education :
                                            </i>
                                        </u>
                                        Afflictions to the 9th house (higher education, long journeys) or weak planetary periods may delay study plans abroad or create hurdles in academic growth.
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5">
                            <button
                                // onClick={handleNextClick}
                                className=" flex items-center gap-2  next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                            >

                                <IoCall className="text-2xl" />
                                <span className="text-xs md:text-sm">
                                    Book your Audio <br /> consultation
                                </span>
                            </button>
                            <button
                                // onClick={handleNextClick}
                                className="flex items-center gap-2 next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                            >
                                <IoVideocam className="text-2xl" />

                                <span className="text-xs md:text-sm">
                                    Book your Video <br /> consultation
                                </span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Education Related Products & Services </strong>
                        •
                    </h1>

                    <div className="love-product-new grid md:grid-cols-4 grid-cols-3  gap-4">
                        {lovepro.map((lp, index) => (
                            <Link
                                href={lp.href}                               
                                key={index}
                                target="-"
                                className="free_store_pro-home  w-auto h-70"
                            >
                                <Image
                                    className="store-img-home"
                                    src={lp.img}
                                    unoptimized
                                    height={120}
                                    width={120}
                                    loading="lazy"
                                    alt="Personalized services"
                                />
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
                        • Dhwani Astro <strong>Puja & Havans for Education </strong>
                        •
                    </h1>
                    <div className="love-product-new grid grid-cols-4 gap-4">
                        {luvpujaarr.map((luvpuj, index) => (
                            <Link
                                key={index} target="-"
                                href={luvpuj.href}
                                className="max-w-xs rounded-xl overflow-hidden  bg-white"
                            >
                                <div className="relative rounded-lg overflow-hidden w-full h-64">
                                    <Image
                                        src={luvpuj.srcc} 
                                        alt="Puja for Relationship Problems"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-2">
                                    <h3 className="text-sm font-medium text-gray-800 truncate">
                                        {luvpuj.nm}
                                    </h3>
                                    <div className="mt-1 flex items-center space-x-2">
                                        <span className="line-through text-gray-400 text-sm">
                                            {luvpuj.old}
                                        </span>
                                        <span className="text-lg font-semibold text-black">
                                            {luvpuj.pr}
                                        </span>
                                        <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-2 py-0.5 rounded">
                                            {luvpuj.off}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                        ;
                    </div>
                </div>
            </div>
        </section>
    );
}
