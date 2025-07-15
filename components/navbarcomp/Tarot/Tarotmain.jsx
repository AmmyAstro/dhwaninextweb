"use client";
import Image from "next/image";
import Recastro from "../../Smcompo/Recastro";
import Freereport from "../../Smcompo/Freereport";
import Link from "next/link";
import useScrollZoom from "@/app/Hooks/scrollZoom";


export default function Tarot() {
useScrollZoom(".head-wrap");
    return (
        <div className="kundli-page w-full md:max-w-7xl  justify-self-center flex flex-col gap-5 items-center justify-center px-2">
            <div className="kundloi-top head-wrap flex flex-col bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-lg p-5">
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

                        <div className="kundli-para flex flex-col text-[#000] text-sm md:text-base gap-2">
                            <p>"Uncover the answers to your most pressing questions through free Tarot readings—whether it's about love, career, or any lingering doubts.
                                But in what ways can Tarot offer guidance and unveil hidden truths?"
                                Want it to sound more mystical, casual, poetic, or anything else?</p>
                            <p className="hidden md:block">Tarot cards and their symbolic meanings have intrigued people for centuries.
                                What started as a game in the 15th century has evolved into a source for spiritual guidance,
                                where life's hardest questions–such as "Is this the right job for me?" or "Am I ready for love?"–can be
                                answered with a single shuffle (or click!) of the Tarot deck.</p>
                            <p className="hidden md:block">Every card in the Tarot deck has a different meaning. When you put cards together and read them as a story,
                                you can draw conclusions about your life. To see dimensions, the deck is divided into two sections:
                                Major Arcana (spiritual themes) and Minor Arcana (experiences, people, and characteristics).
                                Every zodiac sign is associated with a card as well–so pay extra attention if your card comes up during a Tarot reading!</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className=" w-full flex flex-col gap-5">
                <h5 className="text-sm head-wrap text-center md:text-xl text-[#000] font-semibold">
                    <span className="text-red-500">"Get a Free </span> Tarot Reading "
                </h5>

                <div className="px-2 w-[100%] place-self-center  grid grid-cols-2 md:grid-cols-3 md:gap-5 gap-3 " >
                    <div className="tarot head-wrap ">
                        <Link className="shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center w-full h-40 md:h-60"
                            href={"/tarotmain/tarotpred"}><Image alt="Image 1" loading="lazy" unoptimized width={35} height={35} decoding="async" data-nimg="1" className="prblm-image "
                                src="/prblm/imag-tarot_instant-answer.webp" />
                            <div className="flex items-center justify-center absolute bottom-2 w-[100%] left-0">
                                <h3 className="prblm-txt md:w-[80%] w-[85%] rounded-full border justify-self-center self-center place-self-center text-xs sm:text-base ">Tarot Prediction</h3>
                            </div></Link></div>
                    <div className="tarot head-wrap">
                        <Link className=" shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center w-full h-40 md:h-60"
                            href={"/tarotmain/tarotyesno"}><Image alt="Image 1" unoptimized loading="lazy" width={35} height={35} decoding="async" data-nimg="1" className="prblm-image "
                                src="/prblm/imag-tarot_daily-love.webp" />
                            <div className="flex items-center justify-center absolute bottom-2 w-[100%] left-0">
                                <h3 className="prblm-txt md:w-[80%] w-[85%] rounded-full border justify-self-center self-center place-self-center text-xs sm:text-base ">Yes No Tarot</h3>
                            </div>
                        </Link>
                    </div>
                    <div className="tarot head-wrap">
                        <Link className=" shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center w-full  h-40 md:h-60"
                            href={"/tarotmain/tarotwish"}><Image alt="Image 1" unoptimized loading="lazy" width={35} height={35} decoding="async" data-nimg="1" className="prblm-image "
                                src="/prblm/imag-tarot_make-a-wish.webp" />
                            <div className="flex items-center justify-center absolute bottom-2 w-[100%] left-0">
                                <h3 className="prblm-txt md:w-[80%] w-[85%] rounded-full border justify-self-center self-center place-self-center text-xs sm:text-base ">Make A Wish</h3>
                            </div>
                        </Link>
                    </div>
                </div>

                <Freereport />

                <Recastro />
            </div>
        </div>


    );
}
