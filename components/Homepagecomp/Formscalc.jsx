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
            <div className="h-f-par flex flex-col gap-3 items-center justify-center place-self-center w-[100%] md:w-[80%] bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-lg p-5">
                <h5 className="text-xl md:text-xl text-center text-[#000] font-semibold">
                    <span className="text-red-500">Welcome to Free  </span>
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
