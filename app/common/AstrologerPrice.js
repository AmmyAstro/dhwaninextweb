"use client";
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLanguage } from "../context/LangContext";


export default function AstrologerPrice({ mode, astro }) {
    const { messages: t } = useLanguage();


    const dispatch = useDispatch();
    const { loading, userData } = useSelector((state) => state.getuserDetail);

    const [auth, setAuth] = useState(false);

    useEffect(() => {

        setAuth((prevAuth) => (prevAuth !== loading ? loading : prevAuth));
    }, [loading]);




    return (
        <>
            {!auth && (
                <><div className="flex items-center gap-2">
                    <span className="flex items-center justify-center gap-3 text-base font-semibold text-red-500 sm:text-[16px]">
                        {mode === "chat" ? `${t?.astrocard?.free || "Free"}` : `${t?.astrocard?.free || "Free"}`} 
                    </span>
                     <span className="text-sm font-semibold text-black line-through">
                    ₹{mode === "call" ? astro.astro_call_charges : astro.astro_chat_charges} /{t?.astrocard?.min || "min"}
                </span></div></>
            )}

            {auth && (
                <>
                 

                    {userData?.user_status === 0 && (
                        <span className="flex items-center justify-center gap-3 text-sm font-semibold text-red-500 sm:text-lg">
                            {t?.astrocard?.free || "Free"} 
                        </span>
                    )}

                    {userData?.user_status === 1 && (
                        <span className="flex items-center justify-center gap-3 text-sm font-semibold text-red-500 sm:text-lg">
                            ₹5 
                        </span>
                    )}

                    {userData?.user_status === 2 && (
                        <span className="flex items-center justify-center gap-3 text-sm font-semibold text-red-500 sm:text-lg">
                            ₹
                            {mode === "chat"
                                ? astro.disc_chat_charge
                                : astro.disc_call_charge}
                            
                        </span>
                        
                    )}
   <span className="text-sm font-semibold text-black line-through">
                        ₹{mode === "call" ? astro.astro_call_charges : astro.astro_chat_charges} /min
                    </span>

                </>
            )}
        </>
    );
}
