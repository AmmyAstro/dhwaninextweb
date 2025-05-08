"use client"; // Required for interactive UI in Next.js 13+

import Image from "next/image";
import Link from "next/link";
import { IoCall, IoVideocam } from "react-icons/io5";

export default function Pregprob() {
    const lovepro = [
        {
            img: "/prblm/pregbrace.jpg",
            name: "Pregnancy Bracelets",
            href: "https://shop.dhwaniastro.com/collections/pregnancy",
        },
        {
            img: "/prblm/heali1.jpg",
            name: "Pregnancy Pendants",
            href: "/homepage/pregnancy/pregpendant",
        },
        {
            img: "/prblm/pregkav.jpg",
            name: "Pregnancy Protective Kavach",
            href: "https://shop.dhwaniastro.com/products/krishna-kavach-for-pregnancy-protection-blessings-abhimantrit?_pos=1&_psq=Pregnancy+Protective+Kavach&_ss=e&_v=1.0",
        },
        {
            name: "Pregnancy Ring ",
            img: "/prblm/eduring.jpg",
            href : "/homepage/pregnancy/pregring",
        },
        {
            name: " Pregnancy Combo ",
            img: "/prblm/pregcombo.jpg",
            href : "/homepage/pregnancy/pregcombo"
        },  
        {
            name: " Pregnancy Yantra & Pyramid ",
            img: "/prblm/pregyantra.jpg",
            href: "https://shop.dhwaniastro.com/collections/pregnancy/products/3d-brass-mahavidya-chinmasta-yantra-abhimantrit",
        },      
        {
            name: " Pregnancy Crystal Tree ",
            img: "/prblm/tree4.jpg",
            href: "/homepage/pregnancy/pregtree",
        },  
    ];
    const luvpujaarr = [
        {
            srcc: "/prblm/pregp1.jpg",
            nm: "Pregnancy Problems Puja & Yajna: Overcome...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/pregnancy-problems-puja-yajna-overcome-conceiving-challenges-with-pregnancy-issue-rituals?_pos=2&_psq=Pregnancy+Problems+Puja+%26+Yajna&_ss=e&_v=1.0&variant=46045393223898"
        },
        {
            srcc: "/prblm/pregp2.jpg",
            nm: "Conceiving Problem Puja & Yajna: Overcome ...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/pati-patni-mai-never-ending-pyaar-lasting-love-in-married-life-turquoise-abhimantrit-certified?_pos=1&_psq=Conceiving+Problem+Puja&_ss=e&_v=1.0&variant=45963429052634"
        },
        {
            srcc: "/prblm/pregp3.jpg",
            nm: "Santan Gopal Puja & Yajna: For Childless Couple...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/santan-gopal-puja-yajna-for-childless-couples-seeking-the-blessing-of-children-and-protection-during-pregnancy?_pos=1&_psq=Santan+Gopal+Puja&_ss=e&_v=1.0&variant=46029581844698"
        },
        {
            srcc: "/prblm/pregp4.jpg",
            nm: "Garbha Raksha Puja: Divine Blessings for the S...",
            old: "6,999",
            pr: "5,999",
            off: "14 OFF",
            href:"https://shop.dhwaniastro.com/products/garbha-raksha-puja-divine-blessings-for-the-safety-and-well-being-of-mother-and-child?_pos=1&_psq=Garbha+Raksha+Puja&_ss=e&_v=1.0&variant=46032023814362",
        },
    ];
    return (
        <section className="healing_service_new mt-2 justify-self-center sm:max-w-7xl w-full  p-4 ">
            <div className="container flex flex-col gap-8">
                <div className="consult-love flex flex-col items-center gap-2 ">
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1   text-center font-semibold">
                        • Pregnancy Related <strong>Upayas by Dhwani Astro</strong> •
                    </h1>

                    <div className="grid grid-cols-5 gap-10 text-black items-center px-5 py-3 shadow-lg border border-red-300 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100">
                        <div className="flex items-center justify-center">
                            <Image
                                src={"/prblm/pregg.jpeg"}
                                alt="love image"
                                height={100}
                                width={100}
                                className="rounded-lg w-40 h-auto"
                            />
                        </div>
                        <div className="flex-flex-col gap-2 items-center col-span-3">
                            <h5 className="text-xl font-semibold">
                                Pregnancy Related Consultation
                            </h5>
                            <span className="text-base font-bold">
                              
                                ₹2,511.00 – ₹4,111.00
                            </span>
                            <div className="flex flex-col gap-1 text-sm">
                                <h6 className="text-base font-semibold pt-2">
                                    When & Why you need to seek Pregnancy Consultation :
                                </h6>
                                <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                    <li>
                                        <u>
                                            <i>Delay or Difficulty in Conception : </i>
                                        </u>
                                        Afflictions to the 5th house (house of children), or malefic
                                        influences from planets like Rahu, Ketu, or Saturn, can lead
                                        to challenges in conceiving. Astrology helps identify
                                        obstacles and suggest remedies.A weak or afflicted 6th house
                                        (house of disease) or negative influence of Saturn, Rahu, or
                                        Ketu can cause recurring or long-term health problems. An
                                        astrological consultation helps uncover the root planetary
                                        causes.
                                    </li>
                                    <li>
                                        <u>
                                            <i>History of Miscarriage or Unstable Pregnancies : </i>
                                        </u>
                                        A weak Moon, afflicted 5th or 8th house, or unfavorable
                                        Dasha (planetary period) may contribute to emotional stress
                                        and medical complications. Consultation helps guide
                                        spiritual and planetary corrections.
                                    </li>
                                    <li>
                                        <u>
                                            <i>
                                                To Determine Auspicious Time for Conception or
                                                Childbirth :  
                                            </i>
                                        </u>
                                        Astrology can suggest the most favorable
                                        Mahadasha/Antardasha and lunar days (Tithis) for conceiving
                                        or delivering a healthy baby, enhancing the chances of a
                                        smooth pregnancy.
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
                        • Dhwani Astro <strong>Pregnancy Related Products & Services </strong>
                        •
                    </h1>

                    <div className="love-product-new grid md:grid-cols-4 grid-cols-3  gap-4">
                        {lovepro.map((lp, index) => (
                            <Link
                                href={{
                                    pathname: lp.href,
                                    query: { slug: lp.slug },
                                }}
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
                    <h1 className="relative text-[#2f1254] text-md sm:text-2xl py-1  sm:0000;py-2 text-center font-semibold">
                        • Dhwani Astro <strong>Puja & Havans for Pregnancy </strong>
                        •
                    </h1>
                    <div className="love-product-new grid grid-cols-4 gap-4">
                        {luvpujaarr.map((luvpuj, index) => (
                            <Link
                                key={index}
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
