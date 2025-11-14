"use client";
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import AlertLoading from './AlertLoading';
import { useRouter } from "next/navigation";
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { cookieHelper } from '@/src/helpers/cookieHelper';
import { useLanguage } from '../context/LangContext';
import dynamic from 'next/dynamic';


const loadfi = (name) =>
    dynamic(() => import("react-icons/fi").then((mod) => mod[name]));
const loadbi = (name) =>
    dynamic(() => import("react-icons/bi").then((mod) => mod[name]));
const BiSolidPhoneCall = loadbi("BiSolidPhoneCall");
const FiMessageCircle = loadfi("FiMessageCircle");





export default function SingleButton({ astro_charge_chat, availability, astro_charge_call, astro_id, disprice_chat, disprice_call }) {
    const [alert, setAlert] = useState(false);

    const router = useRouter();

    const { userData } = useSelector((state) => state.getuserDetail);
    const [isMounted, setIsMounted] = useState(false);
    const { messages: t } = useLanguage();
    const token = cookieHelper.get("access_token");
    useEffect(() => {
        setIsMounted(!!token);
    }, [token]);
    useEffect(() => {

    }, [userData])


    const chatredirect = () => {

        if (!token) {
            toast.error(`${t?.pop?.pop1 || "You Are Offline. Please Connect to Login"}`);
            return;
        }
        setAlert(true);
        setTimeout(() => {
            setAlert(false);
            router.push(`/chatrequest/${astro_id}`);
        }, 1000);
    };

    const callredirect = () => {

        if (!token) {
            toast.error(`${t?.pop?.pop1 || "You Are Offline. Please Connect to Login"}`);
            return;
        }
        setAlert(true);
        setTimeout(() => {
            setAlert(false);
            router.push(`/callrequest/${astro_id}`);
        }, 2000);
    };

    const astrologeroffline = () => {
        toast.error(
            "Astrologer selected by you is offline now so please choose another astrologer."
        );
    };

    const astrologerbusy = () => {
        toast.success(
            "Astrologer selected by you is Busy now so please choose another astrologer."
        );
    };






    const chat_price = () => {
        let user_price;

        if (userData?.user_status === 0) {
            user_price = "Free";
        } else if (userData?.user_status === 1) {
            user_price = 5;
        } else {
            user_price = disprice_chat;
        }

        return user_price;
    };

    const call_price = () => {
        let user_price;

        if (userData?.user_status === 0) {
            user_price = "Free";
        } else if (userData?.user_status === 1) {
            user_price = 5;
        } else {
            user_price = disprice_call;
        }

        return user_price;
    };

    return (
        <>


            {
                availability === 2 &&

                <button aria-label="Astrologer Busy" className="flex items-center gap-3 px-6  sm:px-8 py-2 text-white bg-yellow-500 rounded-full shadow md:py-3" onClick={astrologerbusy}>
                    <div className="flex flex-col gap-1">

                        <div className="flex items-center gap-3">
                            <FiMessageCircle className="text-xl" />
                            <span className="font-semibold"> Busy</span>
                        </div>


                        <div className=" hidden items-center gap-3">
                            <span className="text-sm font-semibold line-through">₹
                                {astro_charge_chat} /min
                            </span> <span className="font-semibold as-btn-free">{chat_price()}</span>
                        </div>
                    </div>




                </button>
            }

            {
                availability == 1 &&

                <button aria-label="Start Chat" className="flex items-center gap-3 px-6  sm:px-8 py-2 text-white bg-green-600 rounded-full shadow md:py-3"
                    onClick={() => chatredirect()}>
                    <div className="flex flex-col gap-1">

                        <div className="flex items-center gap-3">
                            <FiMessageCircle className="text-xl" />
                            <span className="font-semibold"> Start Chat</span>
                        </div>

                        <div className="hidden items-center gap-3">
                            <span className="text-sm font-semibold line-through">₹
                                {astro_charge_chat} /min
                            </span> <span className="font-semibold as-btn-free">{chat_price()}</span>
                        </div>
                    </div>




                </button>
            }

            {
                availability == 0 &&

                <button aria-label="Astrologer Offline" className="flex items-center gap-3 px-6  sm:px-8 py-2 text-white bg-red-600 rounded-full shadow md:py-3" onClick={astrologeroffline}>
                    <div className="flex flex-col gap-1">

                        <div className="flex items-center gap-3">
                            <FiMessageCircle className="text-xl" />
                            <span className="font-semibold"> Offline</span>
                        </div>


                        <div className="hidden items-center gap-3">
                            <span className="text-sm font-semibold line-through">₹
                                {astro_charge_chat} / min
                            </span> <span className="font-semibold as-btn-free">{chat_price()}</span>
                        </div>
                    </div>




                </button>
            }


            {/* call */}




            {
                availability == 1 &&

                <button aria-label="Start Call" className="flex items-center gap-3 px-6  sm:px-8 py-2 text-white bg-green-600 rounded-full shadow md:py-3" onClick={callredirect}>
                    <div className="flex flex-col gap-1">  <div className="flex items-center gap-3">
                        <BiSolidPhoneCall className="text-xl" /><span className="font-semibold"> Start Call</span></div>
                        <div className="hidden items-center gap-3"> <span className="text-sm font-semibold line-through">₹
                            {astro_charge_call} /
                            min</span> <span className="font-semibold as-btn-free">{call_price()}</span></div></div>
                </button>
            }





            {
                availability == 0 &&


                <button aria-label="Astrologer Offline" className="flex items-center gap-3 px-6  sm:px-8 py-2 text-white bg-red-600 rounded-full shadow md:py-3" onClick={astrologeroffline}>
                    <div className="flex flex-col gap-1">  <div className="flex items-center gap-3">
                        <BiSolidPhoneCall className="text-xl" /><span className="font-semibold"> Offline</span></div>
                        <div className="hidden items-center gap-3">
                            <span className="text-sm font-semibold line-through">₹
                                {astro_charge_call} /
                                min</span> <span className="font-semibold as-btn-free">{call_price()}</span></div></div>
                </button>
            }


            {
                availability == 2 &&


                <button aria-label="Astrologer Busy" className="flex items-center gap-3 px-6  sm:px-8 py-2 text-white bg-yellow-500 rounded-full shadow md:py-3" onClick={astrologerbusy}>
                    <div className="flex flex-col gap-1">  <div className="flex items-center gap-3">
                        <BiSolidPhoneCall className="text-xl" /><span className="font-semibold"> Busy</span></div>
                        <div className="hidden items-center gap-3">
                            <span className="text-sm font-semibold line-through">₹
                                {astro_charge_call} /
                                min</span> <span className="font-semibold as-btn-free">{call_price()}</span></div></div>
                </button>
            }






            <AlertLoading show={alert} title="Please Wait.." />
        </>

    )
}
