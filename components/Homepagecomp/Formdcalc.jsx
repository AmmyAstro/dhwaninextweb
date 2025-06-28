"use client";

import CustomButton from "../Custom/CustomButton";
import { useState } from "react"; 
import { useRouter } from "next/navigation"; 
import UserDetFD from "../Smcompo/UserDetFD";




export default function Formdcalc({ slug }) {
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
        const goToDoub = () => {
         router.push(`/homepage/doubleform/doubleresult/${slug}`);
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

        <div className="basic-kundli-charts pt-3 max-w-6xl  flex flex-col gap-3 md:col-span-4 items-center">
            <div className="h-f-par flex flex-col gap-3 items-center justify-center place-self-center w-[95%] md:w-[100%] bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-lg p-5">
                <h5 className="text-xl md:text-xl text-[#000] font-semibold"><span className="text-red-500">Test Compatibility</span> - Free Calculator
                </h5>
                <span className="text-[#000] text-sm">Generate a brief report on the dynamics of a dynamics between two individuals.
                    It offers insights and advice on their personalities, communication styles, potential challenges, and ways to overcome them.</span>
            </div>

            <section className="basic-details-main w-full">
  

                   <div className="flex flex-col gap-5 w-full p-5 shadow-lg rounded-lg">
                    <div className="flex items-center justify-center gap-4">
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
                        <UserDetFD
                            title="Your Partner's Details"
                            formData={formData}
                            handleChange={handleChange}
                            handleSubmit={handleSubmit}
                            days={days}
                            months={months}
                            years={years}
                            hours={hours}
                            minutesAndSeconds={minutesAndSeconds}
                        />
                    </div>

                    <CustomButton
                        title="Check Compatibility"  
                        onClick={goToDoub}
                        className="mt-4 w-[30%] place-self-center"
                        variant={"purple"}>
                        Check Compatibility</CustomButton>

                </div>

                <div className="result-compat border border-gray-400 rounded-lg p-5  text-[#000] flex flex-col gap-5 mt-5">

                    <div className="flex flex-col gap-2">
                        <h5 className="text-[#000] text-base text-center"><span className="text-red-400 font-semibold">What Is </span> Friendship Calculator?</h5>
                        <span className="text-xs md:text-sm text-[#000]">
                            <p>The friendship calculator by date of birth tests your friendship's potential, helping you determine whether you and your friend are meant to be together for a long time. Though there are no fixed parameters to judge a friendship, this calculator is a fun yet insightful way to check the compatibility percentage between you two.</p>
                            <p>Moreover, the best friend calculator can help you decide if you should be as invested in your friendship as you are. It provides approximate results based on certain astrological concepts that take into consideration names, birth details and zodiac signs. These details are used to analyse trust, loyalty, and love levels between two friends.</p>
                        </span>
                    </div>
                </div>
            </section>
        </div>

    );
}
