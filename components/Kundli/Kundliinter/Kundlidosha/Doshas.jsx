"use client";

import { useState } from "react";
import Image from "next/image";
import { useSelector } from "react-redux";
import {
    useGetKalDoshaMutation,
    useGetManglikDoshaMutation,
    useGetPitraDoshaMutation,
    useGetSadeSatiDoshaMutation,
} from "@/app/redux/services/astrologyAPI";
import CustomButton from "@/components/Custom/CustomButton";
import { useRouter } from "next/navigation";
import { useAPIFetchMHook } from "@/Hooks/useAPIFetchMHook";

const DOSHAS = [
    { id: "manglik", name: "Manglik Dosha", img: "/ds-img/mars.gif" },
    { id: "kal", name: "Kaal Sarp Dosha", img: "/ds-img/k7.png" },
    { id: "pitra", name: "Pitra Dosha", img: "/ds-img/horoscope.gif" },
    { id: "sade", name: "Sade Sati", img: "/ds-img/uranus.gif" },
];

export default function Doshas() {
    const daUserForm = useSelector((state) => state.daUserForm);
    const [active, setActive] = useState("manglik");
    const [show, setShow] = useState(true);

    // APIs with custom hook
    const [getManglik] = useGetManglikDoshaMutation();
    const [getKal] = useGetKalDoshaMutation();
    const [getPitra] = useGetPitraDoshaMutation();
    const [getSade] = useGetSadeSatiDoshaMutation();

    const { data, loading } = useAPIFetchMHook({
        apis: {
            manglik: getManglik,
            kal: getKal,
            pitra: getPitra,
            sade: getSade,
        },
        formData: daUserForm,   
    });

    const handleTabChange = (id) => {
        setShow(false);
        setTimeout(() => {
            setActive(id);
            setShow(true);
        }, 150);
    };

    const Info = ({ label, value, block }) => (
        <div className="mb-2 text-sm text-black">
            <strong>{label}:</strong>{" "}
            {block ? (
                <div dangerouslySetInnerHTML={{ __html: value }} />
            ) : (
                <span>{value}</span>
            )}
        </div>
    );

    const router = useRouter();
    const goToRem = () => {
        router.push(`/inKundli/getKundlipage/suggestion`);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const renderDetails = () => {
        const dosha = data?.[active];
        if (loading || !dosha) {
            return (
                <div className="flex justify-center flex-col gap-4 items-center h-32">
                    <span className="loader-all"></span>
                    <span className="ml-3 text-purple-600 font-medium">
                        Loading Reports...
                    </span>
                </div>
            );
        }

        switch (active) {
            case "manglik":
                return (
                    <>
                        <Info
                            label="Manglik Dosha Present"
                            value={dosha.is_present ?? dosha.present ? "Yes" : "No"}
                        />
                        <Info label="Manglik Status" value={dosha.manglik_status} />
                        <Info
                            label="Percentage"
                            value={`${dosha.percentage_manglik_present}%`}
                        />
                        <Info
                            label="After Cancellation"
                            value={`${dosha.percentage_manglik_after_cancellation}%`}
                        />
                        <Info label="Report" value={dosha.manglik_report} block />
                    </>
                );

            case "kal":
                return (
                    <>
                        <Info
                            label="Kalsharp Dosha Present"
                            value={dosha.is_present ?? dosha.present ? "Yes" : "No"}
                        />
                        <Info label="Type" value={dosha.type} />
                        <Info label="Name" value={dosha.name} />
                        <Info label="House Affected" value={dosha.report?.house_id} />
                        <Info label="One-liner" value={dosha.one_line} />
                        <Info label="Report" value={dosha.report?.report} block />
                    </>
                );

            case "pitra":
                return (
                    <>
                        <Info
                            label="Pitra Dosha Present"
                            value={dosha.is_present ?? dosha.present ? "Yes" : "No"}
                        />
                        <Info
                            label="What is it?"
                            value={dosha.what_is_pitri_dosha}
                            block
                        />
                        <Info label="Causes" value={dosha.rules_matched} block />
                        <Info label="Conclusion" value={dosha.conclusion} block />
                        <Info
                            label="Pitra Dosha Effects"
                            value={dosha.effects}
                            block
                        />
                    </>
                );

            case "sade":
                return (
                    <>
                        <Info
                            label="SadeSati Present"
                            value={dosha.is_present ?? dosha.present ? "Yes" : "No"}
                        />
                        <Info
                            label="Saturn Retrograde"
                            value={dosha.is_saturn_retrograde}
                        />
                        <Info label="Saturn Sign" value={dosha.saturn_sign} />
                        <Info label="Moon Sign" value={dosha.moon_sign} />
                        <Info
                            label="Undergoing Sade Sati"
                            value={dosha.is_undergoing_sadhesati}
                        />
                        <Info
                            label="What is Sade Sati"
                            value={dosha.what_is_sadhesati}
                        />
                    </>
                );
        }
    };

    return (
        <div className="w-full p-4">
            <h2 className="text-xl font-semibold text-center text-purple-700 mb-4">
                • Dosha in Kundli •
            </h2>

            <div className="grid grid-cols-4  justify-center gap-4 mb-6">
                {DOSHAS.map((d) => (
                    <div
                        key={d.id}
                        className="bg-gradient-to-r from-[#c54e5a6b] to-[#7042ac98] w-full  justify-self-center  rounded-xl gap-1 shadow-lg p-3 py-3  text-center flex flex-col items-center justify-center "
                    >
                        <Image
                            src={d.img}
                            alt={d.name}
                            width={30}
                            height={30}
                            className=" w-10 h-10  sm:w-14 sm:h-14 mb-0 rounded-full"
                        />
                        <span className="sm:text-xs xl:text-base text-[12px] text-[#fff] font-semibold w-full rounded-full px-3 py-0">
                            {" "}
                            {d.name}{" "}
                        </span>
                        <span className="w-[70%]  text-xs bg-white rounded-full px-2 py-1 text-gray-800">
                            Present :{" "}
                            <span className="font-semibold text-xs">
                                {data[d.id]?.is_present ?? data[d.id]?.present
                                    ? "Yes"
                                    : "No"}
                            </span>
                        </span>
                        <button
                            onClick={() => handleTabChange(d.id)}
                            className={`flex items-center gap-2 border rounded-full px-4 py-1 text-xs font-semibold transition-all duration-300 ${
                                active === d.id
                                    ? "bg-purple-600 text-white shadow-md border-purple-200"
                                    : "bg-white text-purple-600 border-purple-200 hover:bg-purple-100"
                            }`}
                        >
                            Click
                        </button>
                    </div>
                ))}
            </div>

            <div className=" p-4  bg-purple-50 shadow-md rounded-lg  border-2 border-violet-300 ">
                {renderDetails()}
                <CustomButton
                    onClick={goToRem}
                    className=" px-4 py-1 bg-purple-400 text-white hover:bg-purple-500 text-sm place-self-center rounded-full "
                >
                    Click to check Remedies and Suggestions
                </CustomButton>
            </div>
        </div>
    );
}
