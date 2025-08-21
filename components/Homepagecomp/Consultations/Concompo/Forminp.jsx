
"use client";
import CustomInput from '@/components/Custom/CustomInput';
import { useState } from 'react';

export default function Forminp({ formData, setFormData }) {
const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
};


    const [formData, setFormData] = useState({
        namee: '',
        dob: '',
        tob: '',
        pob: '',
        mail: '',
        num: '',
        gender: '',
        npb: '',
        cc: '',
        txt: '',
    });
    return (

        <div className="flex flex-col  w-[100%] border border-gray-200 rounded-lg  px-4 py-5">
            <h5 className="text-xl font-semibold text-black text-center py-2">Basic Details :</h5>
            <form className="space-y-2 grid md:grid-cols-2 place-content-center  gap-5">
                <div className="flex flex-col items-start justify-between">
                    <CustomInput
                    name="namee"
                        label="Your Name"
                        type="text"
                        placeholder="Write your good name"
                        value={formData.namee}
                        onChange={handleChange}
                        bgredcolor="white"
                        required
                        className="w-[100%] md:w-[80%] "
                    />
                </div>

                <div className="flex flex-col items-start justify-between">

                    <CustomInput
                    name="dob"
                        label="  Date of Birth"
                        type="date"
                        value={formData.dob}
                        onChange={handleChange}
                        bgredcolor="white"
                        required
                        className="w-[100%] md:w-[80%] "
                    />
                </div>

                <div className="flex flex-col items-start justify-between">

                    <CustomInput
                        name="tob"
                        label="Time of Birth"
                        type="time"
                        value={formData.tob}
                        onChange={handleChange}
                        bgredcolor="white"
                        required
                        className="w-[100%] md:w-[80%] "
                    />
                </div>

                <div className="flex flex-col items-start ">

                    <CustomInput
                        name="pob"
                        label=" Place of Birth"
                        type="text"
                        value={formData.pob}
                        onChange={handleChange}
                        bgredcolor="white"
                        required
                        className="w-[100%] md:w-[80%] "
                        placeholder="Write City/Town, State, Country of Birth"
                    />
                </div>

                <div className="flex flex-col  items-start ">
                    <CustomInput
                        name="mail"
                        label=" Email Address"
                        type="email"
                        value={formData.mail}
                        onChange={handleChange}
                        bgredcolor="white"
                        required
                        className="w-[100%] md:w-[80%] "
                        placeholder="Enter your email address"
                    />
                </div>
                <div className="flex flex-col">
                    <label className="block text-gray-700  text-sm md:text-sm mb-1">
                        Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                        <select className="border border-gray-600 h-auto  rounded-l-md p-1 text-base bg-white w-15 mb-1">
                            <option value="+91">IN</option>
                        </select>
                        <CustomInput
                            name="num"
                            type="tel"
                            value={formData.num}
                            pattern="[0-9]{10}"
                            onChange={handleChange}
                            bgredcolor="white"
                            required
                            className="w-[100%] md:w-[80%] rounded-l-md "
                            placeholder="123456789"
                        />
                    </div>
                </div>

                <div className="space-y-2 text-sm md:text-sm">
                    <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                        Native Gender <span className="text-red-500">*</span>
                    </label>
                    <div className="flex text-black flex-col gap-2">
                        {["Male", "Female", "Others"].map((gender) => (
                            <label key={gender} className="flex items-center gap-2">
                                <input
                                    name="gender"
                                    value={formData.gender}
                                    onChange={(e) =>
                                        setFormData({ ...formData, gender: e.target.value })
                                    }
                                    type="radio"
                                    className="border  border-gray-300 form-checkbox  rounded"
                                    required
                                />

                                {gender}
                            </label>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col">

                    <CustomInput
                        name="npb"
                        label="  Native Place Of Birth"
                        value={formData.npb}
                        type="text"
                        onChange={handleChange}
                        bgredcolor="white"
                        required
                        className="w-[100%] md:w-[80%]  "
                        placeholder="Please fill your place of Birth"
                    />
                </div>
                <div className="flex flex-col">

                    <CustomInput
                        name="cc"
                        label="  Native Current City"
                        value={formData.cc}
                        type="text"
                        onChange={handleChange}
                        bgredcolor="white"
                        required
                        className="w-[100%] md:w-[80%]  "
                        placeholder="Please fill current city"
                    />
                </div>

                <div className="flex flex-col text-sm md:text-sm">
                    <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                        Your Detailed Concern{" "}
                        <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        value={formData.txt}
                        onChange={(e) =>
                            setFormData({ ...formData, txt: e.target.value })
                        }
                        rows="4"
                        className=" placeholder:text-sm border border-gray-300 text-black  rounded-md p-1"
                        placeholder="Enter your text here....."
                    ></textarea>
                </div>
            </form>
        </div>

    )
}