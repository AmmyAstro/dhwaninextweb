"use client";

import useScrollZoom from "@/app/Hooks/scrollZoom";
import CustomButton from "@/components/Custom/CustomButton";
import Image from "next/image";
import { IoCall, IoVideocam } from "react-icons/io5";

export default function Consultcompo({ data }) {
useScrollZoom(".head-wrap");
    return (


        <div className="consult-love flex flex-col items-center gap-2 ">
            <h1 className="relative  head-wrap text-[#2f1254] text-md sm:text-2xl py-1   text-center font-semibold">
                • {data.name1} <strong>{data.name2}</strong> •
            </h1>

            <div className="md:grid md:grid-cols-5 flex flex-col justify-start  md:gap-10 gap-5 text-black items-start px-5 py-3 shadow-lg border border-red-300 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100">
                <div className="head-wrap flex items-start justify-start w-[80%] place-self-center">
                    <Image src={data.src} alt="love image" height={100} width={100} className="rounded-lg md:w-40  w-[100%] h-50" />
                </div>
                <div className="flex flex-col  col-span-4">
                    <div className="head-wrap flex flex-col gap-2 items-center ">
                        <h5 className="md:text-xl text-base font-bold ">{data.name}</h5>
                        <span className="text-base font-bold"> {data.price}</span>
                        <div className="flex flex-col gap-1 text-sm">
                            <h6 className="md:text-base text-sm font-semibold pt-2">{data.que} </h6>
                            <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                <li dangerouslySetInnerHTML={{ __html: data.li1 }}></li>
                                <li dangerouslySetInnerHTML={{ __html: data.li2 }}></li>
                                <li dangerouslySetInnerHTML={{ __html: data.li3 }}></li>
                            </ul>
                        </div>

                    </div>

                    <div className="head-wrap grid md:grid-cols-2 grid-cols-2 gap-5">
                        <CustomButton variant={"gcircle"}
                            // onClick={handleNextClick}
                            className=" flex items-center gap-2  next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 shadow"
                        > <IoCall className="text-2xl" />

                            <span className='text-xs md:text-sm'>Book your Audio <br /> consultation</span>
                        </CustomButton>
                        <CustomButton variant={"gcircle"}
                            // onClick={handleNextClick}
                            className="flex items-center gap-2 next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2  shadow"
                        ><IoVideocam className="text-2xl" />

                            <span className='text-xs md:text-sm'>Book your Video <br /> consultation </span>
                        </CustomButton>
                    </div>
                </div>

            </div>
        </div>



    );
}