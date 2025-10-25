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
                <><span className="text-base font-semibold text-red-500 line-through">
                    ₹{mode === "call" ? astro.astro_call_charges : astro.astro_chat_charges}
                </span><span className="flex items-center justify-center gap-3 text-base font-semibold text-black sm:text-sm">
                        {mode === "chat" ? `${t?.astrocard?.free || "Free"}` : `${t?.astrocard?.free || "Free"}`} /{t?.astrocard?.min || "min"}
                    </span></>
            )}

            {auth && (
                <>
                    <span className="text-base font-semibold text-red-500 line-through">
                        ₹{mode === "call" ? astro.astro_call_charges : astro.astro_chat_charges}
                    </span>

                    {userData?.user_status === 0 && (
                        <span className="flex items-center justify-center gap-3 text-base font-semibold text-black sm:text-sm">
                            {t?.astrocard?.free || "Free"} /min
                        </span>
                    )}

                    {userData?.user_status === 1 && (
                        <span className="flex items-center justify-center gap-3 text-base font-semibold text-black sm:text-sm">
                            ₹5 /min
                        </span>
                    )}

                    {userData?.user_status === 2 && (
                        <span className="flex items-center justify-center gap-3 text-base font-semibold text-black sm:text-sm">
                            ₹
                            {mode === "chat"
                                ? astro.disc_chat_charge
                                : astro.disc_call_charge}
                            /min
                        </span>
                    )}


                </>
            )}
        </>
    );
}
