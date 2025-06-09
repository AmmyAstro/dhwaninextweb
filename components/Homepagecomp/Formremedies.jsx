"use client";
import { useState } from 'react';
import Freereport from '../Smcompo/Freereport';
import Recastro from '../Smcompo/Recastro';
import FAQue from '../FAQue';
import Callchatsec from '../Smcompo/Callchatsec';
import { useRouter } from "next/navigation";
import CustomButton from '../Custom/CustomButton';
import CustomInput from '../Custom/CustomInput';
import CustomSelect from '../Custom/CustomSelect';


export default function Formremedies({ slug }) {
    const [formData, setFormData] = useState({
        name: '',
        day: '',
        month: '',
        year: '',
        birthplace:'',
        type: 'Cheiro / Chaldean',
    });
    const currentYear = new Date().getFullYear();
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ]; 
    const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString());
    const years = Array.from({ length: currentYear - 1960 + 1 }, (_, i) => (currentYear - i).toString());
    const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
    const minutesAndSeconds = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '00'));
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data:', formData);
    };
   

    const router = useRouter();

    const gotoGem = () => {
        router.push(`/homepage/formpage/formresult/${slug}`);
    };

    return (
        <section className="kundli-main-page py-5">
            <div className="kundli-page w-full md:max-w-7xl  justify-self-center flex flex-col gap-5 items-center justify-center ">
                <div className="text-[#000] md:p-5 p-2">
                    <h5 className="text-[#2f1254] text-md sm:text-2xl text-center font-semibold">• Get Prediction according to <strong>Your Horoscope</strong> •</h5>
                    <p className="horo-p-mob text-[#000] text-sm">
                        Astrology plays a powerful role in guiding our lives. It helps us understand our strengths, challenges, and the timing of important events. Just like how planets affect nature, they also influence our thoughts, health, emotions, and destiny. Through astrology, we can find solutions to life’s problems using tools like gemstones. These stones carry natural energies that connect with our body and mind. When chosen correctly based on your birth chart, gemstones can bring positive changes—such as better health, mental peace, career growth, and protection from negativity. In this way, astrology becomes a practical guide for a better, more balanced life.                    </p>
                </div>

                <div className="kundli-sec-side-item w-full ">
                    <div className="flex flex-col gap-5 items-center justify-center"> 
                        <div className="md:w-[70%] w-[90%] place-self-center  md:p-6 p-2 py-3 bg-[#dfc7fd6e] shadow-lg rounded-lg">
                            <h2 className="md:text-xl text-center text-[#000] font-semibold md:mb-4 mb-2">
                                Enter your details to get your Horoscope Prediction
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="flex flex-col md:flex-row items-start justify-between">
                                    <div className="w-full">
                                        {/* <label className="block text-xs md:text-sm text-[#666] font-medium">
                                            Name:
                                        </label> */}
                                        {/* <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Enter your name..."
                                            className=" mt-1 p-1.5 md:p-2 shadow-lg rounded-full placeholder:text-xs text-sm text-[#666] bg-white outline-0 border-0 w-[50%]"
                                        /> */}
                                        <CustomInput
                                            label="Name"
                                            type="text"
                                            name="name"
                                            placeholder="Enter Your Name "
                                            value={formData.name}
                                            onChange={handleChange}
                                            bgredcolor="white"
                                            required
                                        // error={formData.name === '' ? 'Name is required' : ''}
                                        />
                                    </div>

                                </div>

                                <div className="dob-dt flex flex-col gap-2 w-full  justify-between">
                                    <div className="">
                                        <label className="block text-xs md:text-sm text-[#666] font-medium">
                                            Date of Birth:
                                        </label>
                                        <div className="flex space-x-2">
                                            <CustomSelect variant={"full"}
                                                name="day"
                                                value={formData.day}
                                                onChange={handleChange}
                                                options={["Day", ...days]}
                                                required
                                                className="w-1/3"
                                            />
                                            <CustomSelect variant={"full"}  
                                                name="month"
                                                value={formData.month}
                                                onChange={handleChange}
                                                options={["Month", ...months]}
                                                requ ired
                                                className="w-1/3"
                                            />
                                            <CustomSelect variant={"full"} 
                                                name="year"
                                                value={formData.year}
                                                onChange={handleChange}
                                                options={["Year", ...years]}
                                                required
                                                className="w-1/3"
                                            />
                                        </div>
                                    </div>

                                    <div className="">
                                        <label className="block text-xs md:text-sm text-[#666] font-medium">
                                            Birth Time:
                                        </label>
                                        <div className="flex space-x-2 ">
                                            <CustomSelect variant={"full"}
                                                name="birthHour"
                                                value={formData.birthHour}
                                                onChange={handleChange}
                                                options={["HH", ...hours]}
                                                required
                                                placeholder="HH"
                                                className="shadow-lg  md:text-sm text-xs md:p-2 p-1.5 bg-white outline-0 border-0 text-[#555] rounded-full"
                                            />
                                            <CustomSelect  variant={"full"}
                                                name="birthMinute"
                                                value={formData.birthMinute}
                                                onChange={handleChange}
                                                options={["MM", ...minutesAndSeconds]}
                                                required
                                                className="shadow-lg  md:text-sm text-xs md:p-2 p-1.5 text-[#555] bg-white outline-0 border-0 rounded-full"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="w-full">
                                         <CustomInput
                                            label="Birth Place"
                                            type="text"
                                            name="birthplace"
                                            placeholder="Enter your place of birth... "
                                            value={formData.name}
                                            onChange={handleChange}
                                            bgredcolor="white"
                                            required
                                        // error={formData.name === '' ? 'Name is required' : ''}
                                        />
                                </div>
                            </form>
                        </div>
                        <div className="flex space-x-4 justify-center w-[70%]">
                            <CustomButton variant={"purple"}
                                type="submit" onClick={gotoGem}
                                className="shadow w-[30%]">
                                SUBMIT
                            </CustomButton>
                        </div>
                    </div>
                    <Freereport />
                    <Recastro />
                </div>
            </div>
            <FAQue />
            <Callchatsec />
        </section>
    );
}





