"use client"; // Required for interactive UI in Next.js 13+
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

import Personal from "@/components/Smcompo/Personal";




export default function Formdcalc({slug}) {
    const [formData, setFormData] = useState({
        name: "",
        dobDay: "",
        dobMonth: "",
        dobYear: "",
        birthHour: "",
        birthMinute: "",
        birthSecond: "",
        birthPlace: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitted Data:", formData);
        alert("Form submitted successfully!");
    };

    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const years = Array.from({ length: 100 }, (_, i) => 1950 + i);
    const hours = Array.from({ length: 24 }, (_, i) => i + 1);
    const minutesAndSeconds = Array.from({ length: 60 }, (_, i) => i);

    const router = useRouter();
    const gotodcalc = () => {
        router.push(`/homepage/doubleform/doubleresult/${slug}`);
    };

    return (
        <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">


            <div className=" md:max-w-7xl kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 gap-5 py-1">
                <div className="basic-kundli-charts pt-3  flex flex-col gap-3 md:col-span-4 items-center">
                <div className="h-f-par flex flex-col gap-3 items-center justify-center place-self-center w-[95%] md:w-[80%]">
                         <h5 className="text-xl md:text-xl text-[#000] font-semibold"><span className="text-red-500">Test Compatibility</span> - Free Calculator
                            </h5>
                            <span className="text-[#000] text-sm">Generate a brief report on the dynamics of a dynamics between two individuals. It offers insights and advice on their personalities, communication styles, potential challenges, and ways to overcome them.</span>
                         </div>
                    {/* <div className="mt-3 shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center sm:w-255 sm:h-35 xl:min-w-100 xl:h-30 md:min-w-40 min-w-80 sm:min-w-55 md:h-40 h-28"
                        href={"/homepage/tarotmain/tarotpred"}><Image alt="Image 1" loading="lazy" unoptimized width={35} height={35} decoding="async" data-nimg="1" className="blur-[3px] w-full  bg-cover"
                            src={"/prblm/compati.jpeg"} />
                      </div> */}
                        

                    <section className="basic-details-main w-full">

                        <div className="get-compat flex flex-col gap-5 ">
                            <div className="compat-patner grid md:grid-cols-2  gap-5">

                                <div className="  md:p-6 p-2 py-3 bg-pink-200 shadow-lg rounded-lg">
                                    <h2 className="md:text-xl text-center text-[#000] font-semibold md:mb-4 mb-2">
                                        Your Details
                                    </h2>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="flex flex-col md:flex-row items-start justify-between">
                                            <div className="w-full">
                                                <label className="block text-xs md:text-sm text-[#666] font-medium">
                                                    Name:
                                                </label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="Enter your name..."
                                                    className=" mt-1 p-1.5 md:p-2 shadow-lg rounded-full placeholder:text-xs text-sm text-[#666] bg-white outline-0 border-0 w-[100%]"
                                                />
                                            </div>

                                        </div>

                                        <div className="dob-dt flex flex-col gap-2 w-full  justify-between">
                                            <div className="">
                                                <label className="block text-xs md:text-sm text-[#666] font-medium">
                                                    Date of Birth:
                                                </label>
                                                <div className="flex space-x-2 ">
                                                    <select
                                                        name="dobDay"
                                                        value={formData.dobDay}
                                                        onChange={handleChange}
                                                        required
                                                        className="shadow-lg w-1/3 md:text-sm text-xs md:p-2 p-1.5  text-[#555] rounded-full bg-white outline-0 border-0"
                                                    >
                                                        <option value="">Day</option>
                                                        {days.map((day) => (
                                                            <option key={day} value={day}>
                                                                {day}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <select
                                                        name="dobMonth"
                                                        value={formData.dobMonth}
                                                        onChange={handleChange}
                                                        required
                                                        className=" shadow-lg w-1/3 md:text-sm text-xs md:p-2 p-1.5  text-[#555] rounded-full bg-white outline-0 border-0"
                                                    >
                                                        <option value="">Month</option>
                                                        {months.map((month, index) => (
                                                            <option key={month} value={index + 1}>
                                                                {month}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <select
                                                        name="dobYear"
                                                        value={formData.dobYear}
                                                        onChange={handleChange}
                                                        required
                                                        className="shadow-lg w-1/3 md:text-sm text-xs md:p-2 p-1.5  text-[#555] rounded-full bg-white outline-0 border-0"
                                                    >
                                                        <option value="">Year</option>
                                                        {years.map((year) => (
                                                            <option key={year} value={year}>
                                                                {year}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="">
                                                <label className="block text-xs md:text-sm text-[#666] font-medium">
                                                    Birth Time:
                                                </label>
                                                <div className="flex space-x-2">
                                                    <select
                                                        name="birthHour"
                                                        value={formData.birthHour}
                                                        onChange={handleChange}
                                                        required
                                                        className=" shadow-lg w-1/3 md:text-sm text-xs md:p-2 p-1.5 bg-white outline-0 border-0 text-[#555] rounded-full"
                                                    >
                                                        <option value="" className="text-[#555]">HH</option>
                                                        {hours.map((hour) => (
                                                            <option key={hour} value={hour}>
                                                                {hour}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <select
                                                        name="birthMinute"
                                                        value={formData.birthMinute}
                                                        onChange={handleChange}
                                                        required
                                                        className=" shadow-lg w-1/3 md:text-sm text-xs md:p-2 p-1.5 text-[#555] bg-white outline-0 border-0 rounded-full"
                                                    >
                                                        <option value="" className="text-[#555]">MM</option>
                                                        {minutesAndSeconds.map((min) => (
                                                            <option key={min} value={min}>
                                                                {min}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <select
                                                        name="birthSecond"
                                                        value={formData.birthSecond}
                                                        onChange={handleChange}
                                                        required
                                                        className="shadow-lg w-1/3 md:text-sm text-xs md:p-2 p-1.5 text-[#555] bg-white outline-0 border-0 rounded-full"
                                                    >
                                                        <option value="" >SS</option>
                                                        {minutesAndSeconds.map((sec) => (
                                                            <option key={sec} value={sec}>
                                                                {sec}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="w-full">
                                            <label className="block text-xs md:text-sm text-[#666] font-medium">
                                                Birth Place:
                                            </label>
                                            <input
                                                type="text"
                                                name="birthPlace"
                                                value={formData.birthPlace}
                                                onChange={handleChange}
                                                required
                                                placeholder="Enter Birth place..."
                                                className="md:w-full w-full mt-1 md:p-2 p-1.5 text-[#666] placeholder:text-xs  rounded-full bg-white outline-0 border-0 shadow-lg"
                                            />
                                        </div>


                                    </form>
                                </div>

                                <div className="  md:p-6 p-2 py-3 bg-red-200 shadow-lg rounded-lg">
                                    <h2 className="md:text-xl  text-center text-[#000] font-semibold mb-4">
                                        Partner's Details
                                    </h2>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="flex flex-col md:flex-row items-start justify-between">
                                            <div className="w-full">
                                                <label className="block text-xs md:text-sm text-[#666] font-medium">
                                                    Name:
                                                </label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="Enter partner's name..."
                                                    className=" mt-1 p-2 shadow-lg rounded-full placeholder:text-xs text-sm text-[#666] bg-white outline-0 border-0 w-[100%]"
                                                />
                                            </div>

                                        </div>

                                        <div className="dob-dt flex flex-col gap-2 w-full  justify-between">
                                            <div className="">
                                                <label className="block text-xs md:text-sm text-[#666] font-medium">
                                                    Date of Birth:
                                                </label>
                                                <div className="flex space-x-2 ">
                                                    <select
                                                        name="dobDay"
                                                        value={formData.dobDay}
                                                        onChange={handleChange}
                                                        required
                                                        className="shadow-lg w-1/3 md:text-sm text-xs md:p-2 p-1.5  text-[#555] rounded-full bg-white outline-0 border-0"
                                                    >
                                                        <option value="">Day</option>
                                                        {days.map((day) => (
                                                            <option key={day} value={day}>
                                                                {day}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <select
                                                        name="dobMonth"
                                                        value={formData.dobMonth}
                                                        onChange={handleChange}
                                                        required
                                                        className=" shadow-lg w-1/3 md:text-sm text-xs md:p-2 p-1.5  text-[#555] rounded-full bg-white outline-0 border-0"
                                                    >
                                                        <option value="">Month</option>
                                                        {months.map((month, index) => (
                                                            <option key={month} value={index + 1}>
                                                                {month}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <select
                                                        name="dobYear"
                                                        value={formData.dobYear}
                                                        onChange={handleChange}
                                                        required
                                                        className="shadow-lg w-1/3 md:text-sm text-xs md:p-2 p-1.5  text-[#555] rounded-full bg-white outline-0 border-0"
                                                    >
                                                        <option value="">Year</option>
                                                        {years.map((year) => (
                                                            <option key={year} value={year}>
                                                                {year}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="">
                                                <label className="block text-xs md:text-sm text-[#666] font-medium">
                                                    Birth Time:
                                                </label>
                                                <div className="flex space-x-2">
                                                    <select
                                                        name="birthHour"
                                                        value={formData.birthHour}
                                                        onChange={handleChange}
                                                        required
                                                        className=" shadow-lg w-1/3 md:text-sm text-xs md:p-2 p-1.5 bg-white outline-0 border-0 text-[#555] rounded-full"
                                                    >
                                                        <option value="" className="text-[#555]">HH</option>
                                                        {hours.map((hour) => (
                                                            <option key={hour} value={hour}>
                                                                {hour}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <select
                                                        name="birthMinute"
                                                        value={formData.birthMinute}
                                                        onChange={handleChange}
                                                        required
                                                        className=" shadow-lg w-1/3 md:text-sm text-xs md:p-2 p-1.5 text-[#555] bg-white outline-0 border-0 rounded-full"
                                                    >
                                                        <option value="" className="text-[#555]">MM</option>
                                                        {minutesAndSeconds.map((min) => (
                                                            <option key={min} value={min}>
                                                                {min}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <select
                                                        name="birthSecond"
                                                        value={formData.birthSecond}
                                                        onChange={handleChange}
                                                        required
                                                        className="shadow-lg w-1/3 md:text-sm text-xs md:p-2 p-1.5 text-[#555] bg-white outline-0 border-0 rounded-full"
                                                    >
                                                        <option value="" >SS</option>
                                                        {minutesAndSeconds.map((sec) => (
                                                            <option key={sec} value={sec}>
                                                                {sec}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs md:text-sm text-[#666] font-medium">
                                                Birth Place:
                                            </label>
                                            <input
                                                type="text"
                                                name="birthPlace"
                                                value={formData.birthPlace}
                                                onChange={handleChange}
                                                required
                                                placeholder="Enter Birth place..."
                                                className="w-full mt-1 md:p-2 p-1.5 text-[#666] placeholder:text-xs  rounded-full bg-white outline-0 border-0 shadow-lg"
                                            />
                                        </div>


                                    </form>
                                </div>

                            </div>
                            <div className="btn-kun flex w-full items-center justify-center">                            
                                    <button onClick={gotodcalc}
                                        type="submit"
                                        className="md:w-[20rem] text-sm w-[10rem] justify-self-center bg-[#2f1254] text-white p-2 rounded-full hover:bg-[#2f1254a1]">
                                        Calculate 
                                    </button>
                            </div>
                        </div>


                        <div className="result-compat border border-gray-400 rounded-lg p-5  text-[#000] flex flex-col gap-5 mt-5">

                            {/* <div className="flex flex-col gap-2">
                                <h5 className="text-[#000] text-base text-center"><span className="text-red-400 font-semibold">What Is </span> Friendship Calculator?</h5>
                                <span className="text-xs md:text-sm text-[#000]">
                                    <p>The friendship calculator by date of birth tests your friendship's potential, helping you determine whether you and your friend are meant to be together for a long time. Though there are no fixed parameters to judge a friendship, this calculator is a fun yet insightful way to check the compatibility percentage between you two.</p>
                                    <p>Moreover, the best friend calculator can help you decide if you should be as invested in your friendship as you are. It provides approximate results based on certain astrological concepts that take into consideration names, birth details and zodiac signs. These details are used to analyse trust, loyalty, and love levels between two friends.</p>
                                </span>
                            </div> */}



                            <Personal />

                        </div>

                    </section>
                </div>


            </div>

        </section>
    );
}
