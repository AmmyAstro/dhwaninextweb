"use client"; // Required for interactive UI in Next.js 13+
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Personal from "@/components/Smcompo/Personal";
import UserDetFD from "../Smcompo/UserDetFD";
import CustomButton from "../Custom/CustomButton";

export default function Formscalc({ slug }) {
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
        const router = useRouter();
     
        const handleChange = (e) => {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        };
        const handleSubmit = (formData) => {
            console.log("Submitted data:", formData);
        };
        const goToSingle = () => {
        router.push(`/homepage/singleform/singleresult/${slug}`);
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



    return (
     
                <div className="basic-kundli-charts pt-3  flex flex-col gap-3 md:col-span-4 items-center">
                    <div className="h-f-par flex flex-col gap-3 items-center justify-center place-self-center w-[100%] md:w-[80%]">
                        <h5 className="text-xl md:text-xl text-center text-[#000] font-semibold">
                            <span className="text-red-500">Welcome to Free  </span>{" "}
                             Prediction Calculator
                        </h5>
                        <span className="text-[#000] text-sm">
                            Your personal day / month / year number and provides a daily
                            report based on it. The report includes advice on self-compassion,
                            forgiveness, and being prepared for unexpected events. It also
                            emphasizes the importance of maintaining a balance in legal and
                            computer matters.
                        </span>
                    </div>
         

                    <section className="basic-details-main max-w-5xl place-self-center">
                          
                        <div className="get-compat flex items-center justifuy-center flex-col gap-5 ">
                            {/* <div className="compat-patner grid md:grid-cols-1  gap-5">
                                <div className="md:w-[60%] w-[92%]  md:p-6 p-2 py-3 bg-purple-200 shadow-lg rounded-lg place-self-center">
                                    <h2 className="md:text-xl text-center text-[#000] font-semibold md:mb-4 mb-2">
                                        To get free report, Fill your details :
                                    </h2>

                                    <fo rm onSubmit={handleSubmit} className="space-y-4">
                                        <div className="flex flex-col md:flex-row items-start justify-between">
                                            <div className="w-[60%]">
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
                                    </form>
                                </div>
                            </div> */}
                             <UserDetFD
                            title="Your Details"
                            formData={formData}
                            handleChange={handleChange}
                            handleSubmit={handleSubmit}
                            days={days}
                            months={months}
                            years={years}
                            hours={hours}
                            minutesAndSeconds={minutesAndSeconds}
                        />
                            <div className="btn-kun flex w-full items-center justify-center">
                               <CustomButton
                                                    title="Check Compatibility"
                                                    onClick={goToSingle}
                                                    className="mt-4 w-[30%] place-self-center"
                                                    variant={"purple"}>
                                                    Check </CustomButton>
                            </div>
                        </div>

                        <div className="result-compat border border-gray-400 rounded-lg p-5  text-[#000] flex flex-col gap-5 mt-5">
                            
                            <div className="flex flex-col gap-2">
                                <h5 className="text-[#000] text-base text-center"><span className="text-red-400 font-semibold">What Is </span> Friendship Calculator?</h5>
                                <span className="text-xs md:text-sm text-[#000]">
                                    <p>The friendship calculator by date of birth tests your friendship's potential, helping you determine whether you and your friend are meant to be together for a long time. Though there are no fixed parameters to judge a friendship, this calculator is a fun yet insightful way to check the compatibility percentage between you two.</p>
                                    <p>Moreover, the best friend calculator can help you decide if you should be as invested in your friendship as you are. It provides approximate results based on certain astrological concepts that take into consideration names, birth details and zodiac signs. These details are used to analyse trust, loyalty, and love levels between two friends.</p>
                                </span>
                            </div>

                            {/* <Personal /> */}
                        </div>
                    </section>
                </div>
   
    );
}
