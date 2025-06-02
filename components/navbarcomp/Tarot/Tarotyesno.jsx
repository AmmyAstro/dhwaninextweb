import { useEffect, useState } from 'react';

import Image from "next/image";
import { useRouter } from 'next/navigation';
import Freereport from "../../Smcompo/Freereport";
import Recastro from "../../Smcompo/Recastro";
import FAQue from "../../FAQue";
import Callchatsec from "../../Smcompo/Callchatsec";
export default function Tarotyesno() {
        const [isMediumScreen, setIsMediumScreen] = useState(false);
    
        useEffect(() => {
            const checkScreenSize = () => {
                setIsMediumScreen(window.innerWidth >= 768); // Tailwind's md breakpoint is 768px
            };
    
            checkScreenSize(); // Initial check
            window.addEventListener('resize', checkScreenSize);
    
            return () => window.removeEventListener('resize', checkScreenSize);
        }, []);
    

    const router = useRouter();

    const handleCardClick = (index) => {

        router.push('/homepage/tarotmain/tarotyesno/tarotyesnoin');
    };

    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-0">
            <div className="kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts  flex flex-col gap-2 md:col-span-4 items-center">

                    <section
                        className="kundli-page w-full md:max-w-7xl  justify-self-center flex flex-col gap-5 items-center justify-center"
                    >
                        <div className="flex flex-col gap-2">
                            <div className="kundloi-top flex flex-col px-3">
                                <h5 className="text-base text-center md:text-xl text-[#000] font-semibold">
                                    <span className="text-red-500">"Tarot Reading " </span>
                                </h5>
                                <div className="kundli-img-txt flex flex-col items-start ">
                                    <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                                        <Image
                                            alt="ganesh ji image"
                                            className="kundli-imgs hidden md:block w-80 h-50 rounded-lg"
                                            loading="lazy"
                                            width={100}
                                            height={100}
                                            src="/ds-img/tarot-card-main.png" />

                                        <div className="kundli-para flex flex-col text-[#000] text-[13px] sm:text-[14px] lg:text-base gap-2">
                                            <p>"Uncover the answers to your most pressing questions through free Tarot readings—whether it's about love, career, or any lingering doubts.
                                                But in what ways can Tarot offer guidance and unveil hidden truths?"
                                                Want it to sound more mystical, casual, poetic, or anything else?</p>
                                            <p>Tarot cards and their symbolic meanings have intrigued people for centuries.
                                                What started as a game in the 15th century has evolved into a source for spiritual guidance,
                                                where life's hardest questions–such as "Is this the right job for me?" or "Am I ready for love?"–can be
                                                answered with a single shuffle (or click!) of the Tarot deck.</p>

                                        </div>
                                    </div>
                                </div>


                                <div className="mt-3 shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center w-full  sm:h-32 sm:w-full xl:h-35   h-28"
                                    href={"/homepage/tarotmain/tarotpred"}><Image alt="Image 1" loading="lazy" unoptimized width={35} height={35} decoding="async" data-nimg="1" className="prblm-image bg-center bg-cover"
                                        src={"/prblm/tarotbg.jpeg"} />
                                    <div className="flex items-center justify-center absolute md:bottom-10 bottom-8 w-[100%] left-0">
                                        <h3 className=" sm:w-[75%] w-[90%] text-[#fff] text-center font-serif justify-self-center self-center place-self-center md:text-4xl text-2xl px-2 py-2 bg-[#00000048] rounded-xl ">Yes No Tarot Reading</h3>
                                    </div></div>



                                <div className="tarot-card pt-10">
                                    <div className="bg-cream w-full min-h-[230px] md:min-h-[300px] flex flex-col items-center">
                                        <h1 className="text-2xl font-serif mb-2 text-black text-center">Pick a card</h1>
                                        <div className="w-full relative flex items-center justify-center mt-5">
                                            <div className="tarot-cards relative w-full md:w-[700px] h-[150px] md:h-[250px]">
                                                {Array.from({ length: 22 }).map((_, i) => (
                                                    <div
                                                        key={i} onClick={() => handleCardClick(i)}
                                                        className="cursor-pointer w-[90px] h-[135px] lg:w-[130px] lg:h-[200px]  sm:w-[90px] sm:h-[135px] bg-[url('/prblm/t-new.png')] bg-cover bg-center rounded shadow-lg absolute z-10 transition-transform duration-20 hover:-translate-y-3"
                                                        style={{
                                                            transform: `translateX(${i * (isMediumScreen ? 30 : 12)}px)`,
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>


                            </div>
                        </div>
                    </section>


                    <Freereport />
                    <Recastro />

                </div>
            </div>
            <FAQue />
            <Callchatsec />
        </section>
    );
}
