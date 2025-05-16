
"use client";
import { useState } from 'react';

export default function Forminp({ data }) {

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const [showconsultSec, setshowconsultSec] = useState(true);
    const [showconsultDetail, setshowconsultDetail] = useState(false);
    const [showSumoutPage, setshowSumoutPage] = useState(false);
    const handleNext = () => {
        setshowconsultSec(false);
        setshowconsultDetail(true);
        setshowSumoutPage(false);
        scrollToTop();
    };

    const handleNextToSummary = () => {
        setshowconsultSec(false);
        setshowconsultDetail(false);
        setshowSumoutPage(true);
        scrollToTop();
    };

    const handleGoBack = () => {
        setshowconsultSec(true);
        setshowconsultDetail(false);
        setshowSumoutPage(false);
        scrollToTop();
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

        <div className="flex flex-col w-full ">
            <h5 className="text-xl font-semibold py-2">Basic Details :</h5>
            <form className="space-y-4 grid md:grid-cols-2 ">
                <div className="flex flex-col items-start justify-between">
                    <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                        Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={formData.namee}
                        onChange={(e) =>
                            setFormData({ ...formData, namee: e.target.value })
                        }
                        type="text"
                        placeholder="Write your good name"
                        className="w-[100%] md:w-[70%] border border-gray-300 rounded-lg p-1 placeholder:text-gray-400 placeholder:text-sm"
                        required
                    />
                </div>

                <div className="flex flex-col items-start justify-between">
                    <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                        Date of Birth <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={formData.dob}
                        onChange={(e) =>
                            setFormData({ ...formData, dob: e.target.value })
                        }
                        type="date"
                        className="text-sm text-black w-[100%] md:w-[70%] border border-gray-300 rounded-lg p-1"
                        required
                    />
                </div>

                <div className="flex flex-col items-start justify-between">
                    <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                        Time of Birth <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={formData.tob}
                        onChange={(e) =>
                            setFormData({ ...formData, tob: e.target.value })
                        }
                        type="time"
                        className="w-[100%] md:w-[70%] border border-gray-300 rounded-lg p-1"
                        required
                    />
                </div>

                <div className="flex flex-col items-start ">
                    <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                        Place of Birth <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={formData.pob}
                        onChange={(e) =>
                            setFormData({ ...formData, pob: e.target.value })
                        }
                        type="text"
                        placeholder="Write City/Town, State, Country of Birth"
                        className="w-[100%] md:w-[70%] border border-gray-300 rounded-lg p-1 placeholder:text-gray-400 placeholder:text-sm"
                        required
                    />
                </div>

                <div className="flex flex-col  items-start ">
                    <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                        Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={formData.mail}
                        onChange={(e) =>
                            setFormData({ ...formData, mail: e.target.value })
                        }
                        type="email"
                        placeholder="Enter your email address"
                        className="placeholder:text-sm w-[100%] md:w-[70%] border border-gray-300  rounded-md p-1"
                        required
                    />
                </div>
                <div className="flex flex-col">
                    <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                        Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="flex">
                        <select className="border border-gray-300  rounded-l-md p-1 text-sm bg-white">
                            <option value="+91">🇮🇳</option>
                        </select>
                        <input
                            value={formData.num}
                            onChange={(e) =>
                                setFormData({ ...formData, num: e.target.value })
                            }
                            type="text"
                            placeholder="081234 56789"
                            className=" placeholder:text-sm w-[100%] md:w-[70%] border border-gray-300  border-l-0 rounded-r-md p-1"
                            required
                        />
                    </div>
                </div>

                <div className="space-y-2 text-sm md:text-sm">
                    <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                        Native Gender <span className="text-red-500">*</span>
                    </label>
                    <div className="flex flex-col gap-2">
                        {["Male", "Female", "Others"].map((gender) => (
                            <label key={gender} className="flex items-center gap-2">
                                <input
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
                    <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                        Native Place Of Birth
                        <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={formData.npb}
                        onChange={(e) =>
                            setFormData({ ...formData, npb: e.target.value })
                        }
                        type="text"
                        placeholder="Please fill your place of Birth"
                        className="placeholder:text-sm w-[100%] md:w-[70%] border border-gray-300  rounded-md p-1"
                        required
                    />
                </div>
                <div className="flex flex-col">
                    <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">
                        Native Current City <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={formData.ncc}
                        onChange={(e) =>
                            setFormData({ ...formData, ncc: e.target.value })
                        }
                        type="text"
                        placeholder="please fill current city"
                        className="placeholder:text-sm w-[100%] md:w-[70%] border border-gray-300  rounded-md p-1"
                        required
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
                        className=" placeholder:text-sm border border-gray-300  rounded-md p-1"
                        placeholder="Enter your text here....."
                    ></textarea>
                </div>
            </form>
        </div>

    )
}