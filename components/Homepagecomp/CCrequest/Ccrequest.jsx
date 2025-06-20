// pages/request.tsx or app/request/page.tsx
import React from "react";
import Image from "next/image";
import CustomInput from "@/components/Custom/CustomInput";
import CustomSelect from "@/components/Custom/CustomSelect";
import { useDispatch, useSelector } from "react-redux";



export default function RequestForm() {
    const gender = ["Male", "Female", "Other"];
    return (
        <div className="flex items-start justify-center gap-5 px-4 my-10 ">

            <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl border border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 py-4 px-6 rounded-t-2xl">
                    <h2 className="text-white text-xl font-semibold text-center">Request to Astrologer</h2>
                </div>

                <form className="grid grid-cols-1 gap-4 p-6 md:grid-cols-3">
                    <div className="flex flex-col">

                        <CustomInput label="Name" placeholder="amrendra" className="w-full text-black border border-gray-500 focus:border-none" required />
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm font-medium mb-1 text-gray-700">Mobile <span className="text-red-500">*</span></label>
                        <div className="flex w-full gap-2 items-center  rounded-md overflow-hidden">
                            <span className="px-2 w-[30%] bg-gray-100 border-b py-1 rounded-full  text-black">🇮🇳 +91</span>
                            <CustomInput type="tel" placeholder="9319490836" required className="w-full border-b focus:border-none border-gray-500 text-black" />


                        </div>
                    </div>

                    <div className="flex flex-col">
                        <label className="mb-1 text-sm font-medium text-gray-700">Gender <span className="text-red-500">*</span></label>

                        <CustomSelect variant={"full"}
                            name="Gender"
                            // value={formData.day}
                            // onChange={handleChange}
                            options={[ ,...gender]}
                            required
                            className="w-full text-black border border-gray-500 focus:border-none"
                        />
                    </div>

                    <div className="flex flex-col">

                        <CustomInput label="Birth Date" type="date" required className="w-full text-black border-b border-gray-500 focus:border-none" />

                    </div>

                    <div className="flex flex-col">

                        <CustomInput label="Birth Time" type="time" required className="w-full text-black border-b border-gray-500 focus:border-none" />

                    </div>

                    <div className="flex flex-col">

                        <CustomInput label="Occupation" placeholder="Your occupation" className="w-full text-black border-b border-gray-500 focus:border-none" required />
                    </div>

                    <div className="flex flex-col md:col-span-3">

                        <CustomInput label="Birth Place" placeholder="Your birth place/location" className="w-full text-black border border-gray-500 focus:border-none" required />
                    </div>

                    <div className="mt-4 text-center md:col-span-3">
                        <button
                            type="submit"
                            className="px-6 py-2 font-semibold text-black transition bg-yellow-400 rounded-full shadow-md hover:bg-yellow-500"
                        >
                            Send chat Request to Astrologer
                        </button>
                    </div>
                </form>
            </div>


            <div className="flex flex-col text-black recent-container">
                <h2 className="recent-heading">Continue With Recent Profiles</h2>

                <div className="grid grid-cols-1 gap-5">
                    <div className="profile-card">
                        <Image src="/ds-img/anvi.svg" alt="Aarav Sharma" width={60} height={60} className="profile-img" />
                        <div className="profile-info ">
                            <span className="profile-name">Aarav Sharma</span>
                            <span className="profile-time">10-08-1998</span>
                            <span className="profile-address">Mumbai, India</span>
                        </div>
                        <button className="selct-btn">Select</button>
                    </div>

                    <div className="profile-card">
                        <Image src="/ds-img/anvi.svg" alt="Priya Verma" width={60} height={60} className="profile-img" />
                        <div className="profile-info ">
                            <span className="profile-name">Priya Verma</span>
                            <span className="profile-time">10-08-1998</span>
                            <span className="profile-address">Delhi, India</span>
                        </div>
                    </div>
                </div>


            </div>

        </div>
    );
}
