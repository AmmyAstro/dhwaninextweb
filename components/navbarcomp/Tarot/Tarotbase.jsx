'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import useScrollZoom from '@/app/Hooks/scrollZoom';
import Freereport from '../../Smcompo/Freereport';
import Recastro from '../../Smcompo/Recastro';

export default function TarotBase({ config }) {
    const {
        routePath,
        heading,
        backgroundImage,
        description,
        imageRight,
        cardCount = 22,
    } = config;

    useScrollZoom('.head-wrap');
    const [isMediumScreen, setIsMediumScreen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const checkScreenSize = () => setIsMediumScreen(window.innerWidth >= 768);
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    const handleCardClick = (i) => router.push(routePath);

    return (
        <div className="basic-kundli-charts flex flex-col gap-2 md:col-span-4 items-center px-2">
            <section className="kundli-main-page sm:py-2 py-2 px-1 w-full md:max-w-7xl flex flex-col gap-5 items-center justify-center">
                <div className="kundli-top flex flex-col px-1 sm:py-2 py-2">
                    <div className="p-5 py-3 bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg">
                        <div className="mt-3 head-wrap shadow-lg relative rounded-lg overflow-hidden flex items-center justify-center w-full sm:h-32 h-28">
                            <Image
                                alt="Hero Banner"
                                loading="lazy"
                                unoptimized
                                width={35}
                                height={35}
                                className="prblm-image bg-center bg-cover"
                                src={backgroundImage}
                            />
                            <div className="absolute sm:bottom-10 bottom-8 w-full left-0 flex justify-center">
                                <h3 className="sm:w-[60%] w-[90%] text-white text-center font-serif sm:text-4xl text-2xl px-2 py-2 bg-black/30 rounded-xl">
                                    {heading}
                                </h3>
                            </div>
                        </div>

                        <div className="kundli-img-txt flex flex-col items-start">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-10 head-wrap">
                                <Image
                                    alt="Side illustration"
                                    className="hidden md:block w-80 h-50 rounded-lg"
                                    loading="lazy"
                                    width={100}
                                    height={100}
                                    src={imageRight}
                                />
                                <div className="kundli-para flex flex-col text-black text-[13px] sm:text-[14px] lg:text-base gap-2">
                                    {description.map((p, i) => (
                                        <p key={i}>{p}</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="tarot-card pt-10">
                        <div className="bg-cream w-full min-h-[230px] md:min-h-[300px] flex flex-col items-center">
                            <h1 className="text-2xl head-wrap font-serif mb-2 text-black text-center">Pick a card</h1>
                            <div className="relative flex items-center justify-center mt-5 w-full">
                                <div className="tarot-cards head-wrap relative w-full md:w-[700px] h-[150px] md:h-[250px]">
                                    {Array.from({ length: cardCount }).map((_, i) => (
                                        <div
                                            key={i}
                                            onClick={() => handleCardClick(i)}
                                            className="cursor-pointer w-[90px] h-[135px] lg:w-[130px] lg:h-[200px] sm:w-[90px] sm:h-[135px] bg-[url('/prblm/tcar.jpeg')] bg-cover bg-center rounded shadow-lg absolute z-10 transition-transform hover:-translate-y-3"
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
            </section>
            <Freereport />
            <Recastro />
        </div>
    );
}
