"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSelector } from "react-redux";
import {
    useGetKalDoshaMutation,
    useGetManglikDoshaMutation,
    useGetPitraDoshaMutation,
    useGetSadeSatiDoshaMutation,
} from "@/app/redux/services/astrologyAPI";

const DOSHAS = [
    { id: "manglik", name: "Manglik Dosha", img: "/ds-img/mars.gif" },
    { id: "kal", name: "Kaal Sarp Dosha", img: "/ds-img/k7.png" },
    { id: "pitra", name: "Pitra Dosha", img: "/ds-img/horoscope.gif" },
    { id: "sade", name: "Sade Sati", img: "/ds-img/uranus.gif" },
];

export default function Doshas() {
    const form = useSelector((state) => state.form);
    const [active, setActive] = useState("manglik");
    const [data, setData] = useState({});
    const [show, setShow] = useState(true);

    const [getKal] = useGetKalDoshaMutation();
    const [getManglik] = useGetManglikDoshaMutation();
    const [getPitra] = useGetPitraDoshaMutation();
    const [getSade] = useGetSadeSatiDoshaMutation();

    useEffect(() => {
        if (!form?.day) return;
        const payload = (({ day, month, year, hour, min, lat, lon, tzone }) => ({ day, month, year, hour, min, lat, lon, tzone }))(form);
        Promise.all([
            getManglik(payload).unwrap(),
            getKal(payload).unwrap(),
            getPitra(payload).unwrap(),
            getSade(payload).unwrap(),
        ])
            .then(([manglik, kal, pitra, sade]) =>
                setData({ manglik, kal, pitra, sade }))
            .catch(() => setData({}));
    }, [form]);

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
            {block ? <div dangerouslySetInnerHTML={{ __html: value }} /> : <span>{value}</span>}
        </div>
    );

    const renderDetails = () => {
        const dosha = data[active];
        if (!dosha) return <p className="text-sm text-gray-400">Loading...</p>;

        switch (active) {
            case "manglik":
                return (
                    <>
                        <Info label="Status" value={dosha.manglik_status} />
                        <Info label="Status" value={(dosha.is_present ?? dosha.present) ? "Yes" : "No"} />
                        <Info label="Percentage" value={`${dosha.percentage_manglik_present}%`} />
                        <Info label="After Cancellation" value={`${dosha.percentage_manglik_after_cancellation}%`} />
                        <Info label="Report" value={dosha.manglik_report} block />
                    </>
                );
            case "kal":
                return (
                    <>
                        <Info label="Type" value={dosha.type} />
                        <Info label="Status" value={(dosha.is_present ?? dosha.present) ? "Yes" : "No"} />
                        <Info label="Name" value={dosha.name} />
                        <Info label="House Affected" value={dosha.report?.house_id} />
                        <Info label="One-liner" value={dosha.one_line} />
                        <Info label="Report" value={dosha.report?.report} block />
                    </>
                );

            case "pitra":
                return (
                    <>
                        <Info label="What is it?" value={dosha.what_is_pitri_dosha} block />
                        <Info label="Status" value={(dosha.is_present ?? dosha.present) ? "Yes" : "No"} />
                        <Info label="Causes" value={dosha.rules_matched} block />
                        <Info label="Conclusion" value={dosha.conclusion} block />
                    </>
                );

            case "sade":
                return (
                    <>
                        <Info label="Undergoing Sade Sati" value={dosha.is_undergoing_sadhesati} />
                        <Info label="Status" value={(dosha.is_present ?? dosha.present) ? "Yes" : "No"} />
                        <Info label="Saturn Sign" value={dosha.saturn_sign} />
                        <Info label="Moon Sign" value={dosha.moon_sign} />
                    </>
                );
        }
    };

    return (
        <div className="w-full p-4">
            <h2 className="text-xl font-semibold text-center text-purple-700 mb-4">• Dosha in Kundli •</h2>

            <div className="grid grid-cols-4  justify-center gap-4 mb-6">
                {DOSHAS.map((d) => (
                    <div key={d.id} className="bg-gradient-to-r from-[#c54e5a6b] to-[#7042ac98] w-full  justify-self-center  rounded-xl gap-1 shadow-lg p-3 py-3  text-center flex flex-col items-center justify-center ">
                        <Image src={d.img} alt={d.name} width={30} height={30} className=" w-10 h-10  sm:w-14 sm:h-14 mb-0 rounded-full" />
                        <span className="text-xs bg-white rounded-full px-2 py-1 text-gray-500">
                            Present :  {(data[d.id]?.is_present ?? data[d.id]?.present) ? "Yes" : "No"}
                        </span>

                        <button
                            onClick={() => handleTabChange(d.id)}
                            className={`flex items-center gap-2 border rounded-full px-4 py-1 text-sm transition-all duration-300 ${active === d.id
                                ? "bg-purple-600 text-white shadow-md"
                                : "bg-white text-purple-600 border-purple-600 hover:bg-purple-100"
                                }`}
                        >
                            {d.name}
                        </button>
                    </div>
                ))}
            </div>

            <div className="border p-4 rounded-md bg-purple-50 shadow-md">{renderDetails()}</div>

        </div>
    );
}
