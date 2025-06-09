"use client";
import { useState } from 'react';
import Freereport from '../Smcompo/Freereport';
import Recastro from '../Smcompo/Recastro';
import FAQue from '../FAQue';
import Callchatsec from '../Smcompo/Callchatsec';
import { useRouter } from "next/navigation";
import CustomInput from '../Custom/CustomInput';
import CustomButton from '../Custom/CustomButton';
import CustomSelect from '../Custom/CustomSelect';



export default function Numerohome() {
    const [formData, setFormData] = useState({
        name: '',
        day: '',
        month: '',
        year: '',
        type: 'Cheiro / Chaldean',
    });
    const currentYear = new Date().getFullYear();
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString());
    const years = Array.from({ length: currentYear - 1960 + 1 }, (_, i) => (currentYear - i).toString());
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleReset = () => {
        setFormData({
            name: '',
            day: '',
            month: '',
            year: '',
            type: 'Cheiro / Chaldean',
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data:', formData);
    };
    const router = useRouter();

    const gotoNumero = () => {
        router.push("/homepage/inKundli/getKundlipage/numerokundli");
    };

    return (
        <section className="kundli-main-page py-5">
            <div className="kundli-page w-full md:max-w-7xl  justify-self-center flex flex-col gap-5 items-center justify-center ">
                <div className="text-[#000] md:p-5 p-2">
                    <h5 className="text-[#2f1254] text-xl sm:text-2xl text-center font-semibold">• About <strong>Numerology</strong> •</h5>
                    <p className="horo-p-mob text-[#000] text-sm">
                        The divine technique of evaluating many parts of one's life and predicting the future using numbers is known as numerology. It basically builds a link between the frequency of these numbers and certain events that happen to a person. It also correlates numbers with English alphabets in order to decipher their numerological meaning and the impact of one's name, address, and other personal information on one's life.
                    </p>
                    <p className="horo-p-mob text-[#000] text-sm">Everything in the Universe that occupies space has a frequency that can be measured in numbers. Finding out your governing number, destiny number, and life path number are all powerful numbers that can help you determine your fate. With the best Numerology predictions and expert counsel of our renowned Numerologists, you may eliminate the negative effects of any impediment in your path and live a beautiful life.</p>
                </div>

                <div className="kundli-sec-side-item w-full  flex flex-col">
                    {/* <div className="text-black w-[70%] mx-auto mt-2 p-4 bg-purple-100 border-2 border-purple-500 shadow-md rounded-md">
                        <h2 className="text-xl md:text-2xl text-center font-semibold mb-6">Get Ruling Number Predictions</h2>
                        <form onSubmit={handleSubmit}>

                            <CustomInput
                                label="Name"
                                type="text"
                                name="name"
                                placeholder="Enter Your Name "
                                value={formData.name}
                                onChange={handleChange}
                                bgredcolor="bg-purple-50"
                                className="border border-gray-300 placeholder:text-gray-600 rounded-full focus:outline-none focus:ring focus:border-purple-400 "
                                required
                            // error={formData.name === '' ? 'Name is required' : ''}
                            />

                            <div className="my-4">
                                <label className="block text-sm font-semibold mb-1">
                                    Date <span className="text-purple-600 font-bold">(DD/MM/YYYY) *</span>
                                </label>
                                <div className="flex space-x-2">
                                    <CustomSelect variant={"half"}
                                        name="day"
                                        value={formData.day}
                                        onChange={handleChange}
                                        options={["Day", ...days]}
                                        required
                                        className=""
                                    />
                                    <CustomSelect variant={"half"}
                                        name="month"
                                        value={formData.month}
                                        onChange={handleChange}
                                        options={["Month", ...months]}
                                        requ ired
                                        className=" "
                                    />
                                    <CustomSelect variant={"half"}
                                        name="year"
                                        value={formData.year}
                                        onChange={handleChange}
                                        options={["Year", ...years]}
                                        required
                                        className=""
                                    />
                                </div>
                        
                            </div>

                            <div className="flex space-x-4 justify-center">
                                <CustomButton type="submit" onClick={gotoNumero} variant={"purple"}>
                                    SUBMIT
                                </CustomButton>
                                <CustomButton type="button" onClick={handleReset} variant={"purple"} >
                                    RESET
                                </CustomButton>
                            </div>
                        </form>

                    </div> */}

                    <div className="flex justify-center w-[60%] items-center min-h-screen bg-gray-100">
                  
                            <div className="bg-purple-200 p-6 rounded-2xl shadow-lg md:w-96 w-[18rem] text-center">
                                <div className="relative md:w-24 md:h-24 w-20 h-20 rounded-full overflow-hidden border-4 border-yellow-400 mx-auto">
                                    {/* <img  alt="Astrologer" className="w-full h-full object-cover" /> */}
                                </div>

                                <h2 className="text-xl font-semibold mt-4">hello</h2>

                                <div className="flex items-center justify-center mt-2">
                                    <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                                        Chat
                                    </span>
                                    <span className="ml-2 text-gray-600 text-sm">
                                        Wait Time:
                                    </span>
                                </div>

                                <p className="text-gray-500 mt-2">
                                    Thank you! Kindly wait for the astrologer to accept the chat request.
                                </p>

                          
                                    <div className="flex justify-between mt-4">
                                        <button
                                            // onClick={emitChatAccept}
                                            className="bg-green-500 text-white px-4 py-2 rounded-full"
                                        >
                                            Accept
                                        </button>
                                        <button
                                            // onClick={emitChatReject}
                                            className="bg-red-500 text-white px-4 py-2 rounded-full"
                                        >
                                            Reject
                                        </button>
                                    </div>
                            

                              
                                    {/* <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                                        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                                            <h2 className="text-xl font-semibold text-red-500">Chat Rejected</h2>
                                            <p className="text-gray-600 mt-2">
                                                The astrologer has rejected the chat request.
                                            </p>
                                        </div>
                                    </div> */}
                            

                         
                                    {/* <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                                        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                                            <h2 className="text-xl font-semibold text-red-500">Chat End!</h2>
                                            <p className="text-gray-600 mt-2">
                                                You didn’t accept the chat request in time. Please try again.
                                            </p>
                                        </div>
                                    </div> */}
                             
                            </div>
                    
                    </div>
                </div>
            </div>

            <Freereport />
            <Recastro />
            <FAQue />
            <Callchatsec />
        </section>
    );
}







