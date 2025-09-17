'use client';

import CustomButton from "../Custom/CustomButton";
import { useState } from "react"; 
import { useRouter } from "next/navigation"; 
import UserDetFD from "../Smcompo/UserDetFD";

export default function Formdcalc({ slug }) {
    const router = useRouter();

    const [boyData, setBoyData] = useState({
        name: "",
        dobDay: "",
        dobMonth: "",
        dobYear: "",
        birthHour: "",
        birthMinute: "",
        birthSecond: "",
        birthPlace: "",
    });

    const [girlData, setGirlData] = useState({
        name: "",
        dobDay: "",
        dobMonth: "",
        dobYear: "",
        birthHour: "",
        birthMinute: "",
        birthSecond: "",
        birthPlace: "",
    });

    const handleBoyChange = (e) => {
        setBoyData({ ...boyData, [e.target.name]: e.target.value });
    };

    const handleGirlChange = (e) => {
        setGirlData({ ...girlData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

       
        const payload = {
            m_day: +boyData.dobDay,
            m_month: +boyData.dobMonth,
            m_year: +boyData.dobYear,
            m_hour: +boyData.birthHour,
            m_min: +boyData.birthMinute,
            m_lat: 0,
            m_lon: 0,
            m_tzone: 5.5,
            m_birthplace: boyData.birthPlace,

            f_day: +girlData.dobDay,
            f_month: +girlData.dobMonth,
            f_year: +girlData.dobYear,
            f_hour: +girlData.birthHour,
            f_min: +girlData.birthMinute,
            f_lat: 0,
            f_lon: 0,
            f_tzone: 5.5,
            f_birthplace: girlData.birthPlace,
        };

        console.log("Payload for API:", payload);

        // Navigate to results page
        router.push(`/doubleform/doubleresult/${slug}`);
    };

    const months = [
        "January","February","March","April","May","June","July","August","September","October","November","December"
    ];
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const years = Array.from({ length: 100 }, (_, i) => 1950 + i);
    const hours = Array.from({ length: 24 }, (_, i) => i + 1);
    const minutesAndSeconds = Array.from({ length: 60 }, (_, i) => i);

    return (
        <div className="basic-kundli-charts pt-3 max-w-6xl flex flex-col gap-3 md:col-span-4 items-center">
            <div className="h-f-par flex flex-col gap-3 items-center justify-center place-self-center w-[95%] md:w-[100%] bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-lg p-5">
                <h5 className="text-xl md:text-xl text-[#000] font-semibold">
                    <span className="text-red-500">Test Compatibility</span> - Free Calculator
                </h5>
                <span className="text-[#000] text-sm">
                    Generate a brief report on the dynamics between two individuals.
                </span>
            </div>

            <form onSubmit={handleSubmit} className="basic-details-main w-full">
                <div className="flex flex-col gap-5 w-full p-5 shadow-lg rounded-lg">
                    <div className="flex items-center justify-center gap-4 flex-wrap">
                        <UserDetFD
                            title="Boy's Details"
                            formData={boyData}
                            handleChange={handleBoyChange}
                            days={days}
                            months={months}
                            years={years}
                            hours={hours}
                            minutesAndSeconds={minutesAndSeconds}
                        />
                        <UserDetFD
                            title="Girl's Details"
                            formData={girlData}
                            handleChange={handleGirlChange}
                            days={days}
                            months={months}
                            years={years}
                            hours={hours}
                            minutesAndSeconds={minutesAndSeconds}
                        />
                    </div>

                    <CustomButton
                        type="submit"
                        className="mt-4 w-[30%] place-self-center"
                        variant={"purple"}>
                        Check Compatibility
                    </CustomButton>
                </div>
            </form>
        </div>
    );
}
