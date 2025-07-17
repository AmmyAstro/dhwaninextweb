'use client';
import React from "react";
import Image from "next/image";
import CustomButton from "../Custom/CustomButton";

export default function AstrowaitPop({ name = "Astro Name", imgSrc = "/ds-img/a.jpg", onAccept, onReject }) {
    return (
        <div className="fixed inset-0 flex items-center rounded-full justify-center bg-[#0000] bg-opacity-40 z-50 bottom-2">
            <div className="bg-white absolute bottom-0 rounded-full shadow-lg px-8 py-1 flex gap-8 items-center  min-w-[340px]">
                <Image
                    src={imgSrc}
                    alt={name}
                    width={80}
                    height={80}
                    className="w-14 h-14 rounded-full object-cover border-4 border-yellow-400"
                />

                <div className="flex flex-col items-start ">
                    <span className="text-base font-semibold text-gray-800">{name}</span>
                    <div className="text-xs text-gray-400"><span>0.00</span> <span>/min</span></div>
                    <span className="text-sm text-gray-500">Waiting for your response</span>
                </div>
                <div className="flex flex-col gap-1 mt-2">
                    <CustomButton variant={"green"}
                        onClick={onAccept}
                        className="bg-green-500 text-sm  w-20 hover:bg-green-700 text-white px-4 py-2 rounded-full font-medium shadow"
                    >
                        Accept
                    </CustomButton>
                    <CustomButton variant={"redo"}
                        onClick={onReject}
                        className="bg-red-500 text-sm w-20 hover:bg-red-700 text-white px-5 py-2 rounded-full font-medium shadow"
                    >
                        Reject
                    </CustomButton>
                </div>
            </div>
        </div>
    );
};

