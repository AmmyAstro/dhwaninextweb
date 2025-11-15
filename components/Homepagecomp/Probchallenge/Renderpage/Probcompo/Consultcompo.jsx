"use client";

import { useState } from "react";
import useScrollZoom from "@/app/hooks/scrollZoom";
import CustomButton from "@/components/Custom/CustomButton";
import Image from "next/image";
import Forminp from "@/components/Homepagecomp/Consultations/Concompo/Forminp";


const loadioo = (name) =>
  dynamic(() => import("react-icons/io5").then((mod) => mod[name]));

const IoCall = loadioo("IoCall");

export default function Consultcompo({ data }) {
    const [formDat, setformDat] = useState({
        name: "",
        dob: "",
        tob: "",
        pob: "",
        mail: "",
        num: "",
        gender: "",
        txt: "",
    });
    useScrollZoom(".head-wrap");

    const [showModal, setShowModal] = useState(false);

    return (
        <div className="consult-love flex flex-col items-center gap-2">
            <h1 className="relative head-wrap text-[#2f1254] text-md sm:text-2xl py-1 text-center font-semibold">
                • {data.name1} <strong>{data.name2}</strong> •
            </h1>

       
            <div className="md:grid md:grid-cols-5 flex flex-col justify-start md:gap-10 gap-5 text-black items-start px-5 py-3 shadow-lg border border-red-300 rounded-lg bg-gradient-to-r from-pink-100 to-yellow-100">
                <div className="head-wrap flex items-start justify-start w-[80%] place-self-center">
                    <Image
                        src={data.src}
                        alt="love image"
                        height={100}
                        width={100}
                        className="rounded-lg md:w-40 w-[100%] h-50"
                    />
                </div>
                <div className="flex flex-col col-span-4">
                    <div className="head-wrap flex flex-col gap-2 items-center ">
                        <h5 className="md:text-xl text-base font-bold">{data.name}</h5>
                        <span className="text-base font-bold"> {data.price}</span>
                        <div className="flex flex-col gap-1 text-sm">
                            <h6 className="md:text-base text-sm font-semibold pt-2">
                                {data.que}{" "}
                            </h6>
                            <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                <li dangerouslySetInnerHTML={{ __html: data.li1 }}></li>
                                <li dangerouslySetInnerHTML={{ __html: data.li2 }}></li>
                                <li dangerouslySetInnerHTML={{ __html: data.li3 }}></li>
                            </ul>
                        </div>
                    </div>

                    <div className=" grid md:grid-cols-1 grid-cols-1 items-center justify-center gap-5">
                        <CustomButton 
                            aria-label="Book your Audio consultation"
                            variant={"gcircle"}
                            onClick={() => setShowModal(true)} 
                            className="flex items-center gap-2 next-cont justify-center w-[40%] mt-4 place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 shadow"
                        >
                            <IoCall className="text-2xl" />
                            <span className="text-xs md:text-sm text-center">
                                Book your Audio consultation
                            </span>
                        </CustomButton>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-[#00000035] bg-opacity-50 z-50">
                    <Forminp formDat={formDat} setformDat={setformDat} onClose={() => setShowModal(false)}/>
                </div>
            )}
        </div>
    );
}
