"use client";
import Image  from "next/image";
export default function AboutP() {

    return (
        <div>
            <section className="horo-icons-zod relative w-full mx-auto py-5 mt-[6px] h-[10rem] sm:py-5 px-4 rounded-b-xl  overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div
                        className="w-3/3 h-full bg-cover  bg-center"
                        style={{ backgroundImage: "url('/ds-img/mnew.jpg')" }}
                    ></div>
                </div>

                <div className="relative service-horocope flex flex-col justify-center">
                    <div className=" flex flex-col  justify-center  bg-[#00000094] px-15 py-5 w-[50%] place-self-center rounded-xl">
                        <h1 className="text-[#efd335] text-base sm:text-2xl  text-center font-semibold">
                            • Unlock Your Destiny With Dhwani Astro •
                        </h1>
                    </div>
                </div>

            </section>

            <div className="mt-3 shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center w-full  sm:h-32 sm:w-full xl:h-35   h-28"
                href={"/homepage/tarotmain/tarotpred"}><Image alt="Image 1" loading="lazy" unoptimized width={35} height={35} decoding="async" data-nimg="1" className="prblm-image bg-center bg-cover"
                    src={"/prblm/tarotbg.jpeg"} />
                <div className="flex items-center justify-center absolute md:bottom-10 bottom-8 w-[100%] left-0">
                    <h3 className=" sm:w-[60%] w-[90%] text-[#fff] text-center font-serif justify-self-center self-center place-self-center md:text-4xl text-2xl px-0 py-2 bg-[#00000048] rounded-xl ">Make a Wish Tarot Reading</h3>
                </div></div>
        </div>
    )
}  