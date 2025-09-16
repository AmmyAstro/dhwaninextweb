"use client"; 

import { useState } from "react";


export default function Planetpanch() {   
    return ( 
                <div className="basic-kundli-charts  flex flex-col gap-2 md:col-span-4 items-center">

                    <section  className="basic-details text-[#000] main w-full flex flex-col gap-5 border border-purple-100 rounded-lg px-1 md:px-4 py-2">
                        <div className="basic-det w-full">
                            <h5 className="md:p-5 p-2 text-center justify-self-center md:text-2xl text-xl text-[#000]">Planet Panchang</h5>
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
    
    );
}
