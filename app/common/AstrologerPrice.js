import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";



export default function AstrologerPrice({ mode, astro }) {
    const dispatch = useDispatch();
    const { loading, userData } = useSelector((state) => state.getuserDetail);

    const [auth, setAuth] = useState(false);

    useEffect(() => {

    }, [userData]);

    useEffect(() => {
        if (loading) {
            setAuth(true);
        } else {
            setAuth(false);
        }
    }, [loading]);

    useEffect(() => {

    }, [auth])



    return (
        <>
            {!auth && (
                <><span className="text-base font-semibold text-red-500 line-through">
                    ₹{mode === "call" ? astro.astro_call_charges : astro.astro_chat_charges}
                </span><span className="flex items-center justify-center gap-3 text-base font-semibold text-black sm:text-sm">
                        {mode === "chat" ? "Free" : "Free"} /min
                    </span></>
            )}

            {auth && (
                <>
                    <span className="text-base font-semibold text-red-500 line-through">
                        ₹{mode === "call" ? astro.astro_call_charges : astro.astro_chat_charges}
                    </span>

                    {userData?.user_status === 0 && (
                        <span className="flex items-center justify-center gap-3 text-base font-semibold text-black sm:text-sm">
                            Free /min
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
