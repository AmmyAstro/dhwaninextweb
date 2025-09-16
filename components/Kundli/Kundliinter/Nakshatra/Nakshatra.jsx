'use client'

import { useState } from "react";
import Nakprev from "./Nakprev";
import Naktoday from "./Naktoday";
import Naktomm from "./Naktomm";

const nakarr = [
    { id: "nakprev", label: "Yesterday Nakshatra Prediction", component: < Nakprev /> },
    { id: "naktoday", label: "Today Nakshatra Prediction", component: <Naktoday /> },
    { id: "naktomm", label: "Tomorrow Nakshatra Prediction", component: <Naktomm /> }
]


export default function Nakshatra() {
    const [nakkTab, setNakTab] = useState("naktoday");

    return (
        <section className="basic-ul-main w-full">

            <div className="flex flex-col gap-1">
                <h5 className="text-xl md:text-xl text-[#000] font-semibold text-center">
                    <span className="text-red-500">"Nakshatra : </span>
                    Report"
                </h5>                <div className="basic-list bg-[#2f1254] px-10 py-2 rounded-lg">
                    <ul className="basic-li flex items-center gap-5 justify-self-center self-center">
                        {nakarr.map((ntab) => (
                            <li
                                key={ntab.id}
                                onClick={() => setNakTab(ntab.id)}
                                className={`cursor-pointer lg:px-5 text-xs px-2 py-1 md:text-base lg:py-1 rounded-full ${nakkTab === ntab.id ? "bg-purple-500 text-white" : " text-white"
                                    }`}     >
                                {ntab.label}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="basic-down py-5">
                    {nakarr.find((ntab) => ntab.id === nakkTab)?.component}
                </div>
            </div>


        </section>
    );




}