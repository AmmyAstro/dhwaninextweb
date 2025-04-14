"use client"; // Required for interactive UI in Next.js 13+

import { useState } from "react";


const planetarr = [
    {
        "id": 0,
        "name": "Sun",
        "fullDegree": 252.09460460591438,
        "normDegree": 12.094604605914384,
        "speed": 1.0193591661518109,
        "isRetro": "false",
        "sign": "Sagittarius",
        "signLord": "Jupiter",
        "nakshatra": "Mool",
        "nakshatra_lord": "Ketu",
        "nakshatra_pad": 4,
        "house": 8
    },
    {
        "id": 1,
        "name": "Moon",
        "fullDegree": 270.5122653639715,
        "normDegree": 0.512265363971494,
        "speed": 11.825128877575814,
        "isRetro": "false",
        "sign": "Capricorn",
        "signLord": "Saturn",
        "nakshatra": "Uttra Shadha",
        "nakshatra_lord": "Sun",
        "nakshatra_pad": 2,
        "house": 9
    },
    {
        "id": 2,
        "name": "Mars",
        "fullDegree": 188.3815319262027,
        "normDegree": 8.381531926202712,
        "speed": 0.5887946253305186,
        "isRetro": "false",
        "sign": "Libra",
        "signLord": "Venus",
        "nakshatra": "Swati",
        "nakshatra_lord": "Rahu",
        "nakshatra_pad": 1,
        "house": 6
    },
    {
        "id": 3,
        "name": "Mercury",
        "fullDegree": 253.0225800960178,
        "normDegree": 13.022580096017805,
        "speed": 1.5996369506881676,
        "isRetro": "false",
        "sign": "Sagittarius",
        "signLord": "Jupiter",
        "nakshatra": "Mool",
        "nakshatra_lord": "Ketu",
        "nakshatra_pad": 4,
        "house": 8
    },
    {
        "id": 4,
        "name": "Jupiter",
        "fullDegree": 38.72221374275588,
        "normDegree": 8.722213742755883,
        "speed": -0.09338056617041195,
        "isRetro": "true",
        "sign": "Taurus",
        "signLord": "Venus",
        "nakshatra": "Krittika",
        "nakshatra_lord": "Sun",
        "nakshatra_pad": 4,
        "house": 1
    },
    {
        "id": 5,
        "name": "Venus",
        "fullDegree": 297.99666783266633,
        "normDegree": 27.996667832666333,
        "speed": 1.1216268488510852,
        "isRetro": "false",
        "sign": "Capricorn",
        "signLord": "Saturn",
        "nakshatra": "Dhanishtha",
        "nakshatra_lord": "Mars",
        "nakshatra_pad": 2,
        "house": 9
    },
    {
        "id": 6,
        "name": "Saturn",
        "fullDegree": 30.93943500416237,
        "normDegree": 0.9394350041623696,
        "speed": -0.05047862107117041,
        "isRetro": "true",
        "sign": "Taurus",
        "signLord": "Venus",
        "nakshatra": "Krittika",
        "nakshatra_lord": "Sun",
        "nakshatra_pad": 2,
        "house": 1
    },
    {
        "id": 7,
        "name": "Rahu",
        "fullDegree": 82.06172359607255,
        "normDegree": 22.061723596072554,
        "speed": -0.052992016996976136,
        "isRetro": "true",
        "sign": "Gemini",
        "signLord": "Mercury",
        "nakshatra": "Punarvasu",
        "nakshatra_lord": "Jupiter",
        "nakshatra_pad": 1,
        "house": 2
    },
    {
        "id": 8,
        "name": "Ketu",
        "fullDegree": 262.06172359607257,
        "normDegree": 22.061723596072568,
        "speed": -0.052992016996976136,
        "isRetro": "true",
        "sign": "Sagittarius",
        "signLord": "Jupiter",
        "nakshatra": "Purva Shadha",
        "nakshatra_lord": "Venus",
        "nakshatra_pad": 3,
        "house": 8
    },
    {
        "id": 9,
        "name": "Ascendant",
        "fullDegree": 47.8718183438523,
        "normDegree": 17.871818343852297,
        "speed": 0, 
        "isRetro": "false",
        "sign": "Taurus",
        "signLord": "Venus",
        "nakshatra": "Rohini",
        "nakshatra_lord": "Moon",
        "nakshatra_pad": 3,
        "house": 1
    }
]


export default function Planetpanch() {
    // const [actFav, setActfav] = useState(0);
    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">
            <div className="kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts  flex flex-col gap-2 md:col-span-4 items-center">

                    <section  className="basic-details text-[#000] main w-full flex flex-col gap-5 border border-purple-100 rounded-lg px-1 md:px-4 py-2">
                        <div className="basic-det w-full">
                            <h5 className="md:p-5 p-2 text-center justify-self-center md:text-2xl text-xl text-[#000]">Planet Panchange</h5>
                            <div className="overflow-x-auto w-[22rem] md:w-full text-[#000] text-xs md:text-sm">
                                <div className="basic-box flex flex-col gap-1 w-[50rem] md:w-full">
                                    <div className="pl-ul grid grid-cols-9 bg-purple-400 rounded-lg px-5 py-2 gap-4">
                                        <h5 className="text-sm font-semibold">Id</h5>
                                        <h5 className="text-sm font-semibold">Name</h5>
                                        <h5 className="text-sm font-semibold">Retro(R)</h5>
                                        <h5 className="text-sm font-semibold">Sign</h5>
                                        <h5 className="text-sm font-semibold">SignLord</h5>
                                        <h5 className="text-sm font-semibold">Nakshatra</h5>
                                        <h5 className="text-sm font-semibold">Nakshatra_lord</h5>
                                        <h5 className="text-sm font-semibold">Nakshatra_pad</h5>
                                        <h5 className="text-sm font-semibold">House</h5>
                                    </div>

                                    {planetarr.map((plar, index) => (
                                        <div key={index} className="basic-card grid grid-cols-9 gap-4 bg-purple-200 rounded-lg px-5 py-2">
                                            <span className="text-sm">{plar.id}</span>
                                            <span className="text-sm">{plar.name}</span>
                                            <span className="text-sm">{plar.isRetro}</span>
                                            <span className="text-sm">{plar.sign}</span>
                                            <span className="text-sm">{plar.signLord}</span>
                                            <span className="text-sm">{plar.nakshatra}</span>
                                            <span className="text-sm">{plar.nakshatra_lord}</span>
                                            <span className="text-sm">{plar.nakshatra_pad}</span>
                                            <span className="text-sm">{plar.house}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>


                    </section>

                </div>
            </div>
        </section>
    );
}
