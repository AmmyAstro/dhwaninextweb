"use client";
import { useState } from 'react';
import Freereport from '../Smcompo/Freereport';
import Recastro from '../Smcompo/Recastro';
import FAQue from '../FAQue';
import Callchatsec from '../CallChatsec/Callchatsec';
import { useRouter } from "next/navigation";


export default function Numerohome() {
    const [formData, setFormData] = useState({
        name: '',
        day: '',
        month: '',
        year: '',
        type: 'Cheiro / Chaldean',
    });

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
                    <h5 className="text-[#2f1254] text-md sm:text-2xl text-center font-semibold">• About <strong>Numerology</strong> •</h5>
                    <p className="horo-p-mob text-[#000] text-sm">
                        The divine technique of evaluating many parts of one's life and predicting the future using numbers is known as numerology. It basically builds a link between the frequency of these numbers and certain events that happen to a person. It also correlates numbers with English alphabets in order to decipher their numerological meaning and the impact of one's name, address, and other personal information on one's life.
                    </p>
                    <p className="horo-p-mob text-[#000] text-sm">Everything in the Universe that occupies space has a frequency that can be measured in numbers. Finding out your governing number, destiny number, and life path number are all powerful numbers that can help you determine your fate. With the best Numerology predictions and expert counsel of our renowned Numerologists, you may eliminate the negative effects of any impediment in your path and live a beautiful life.</p>
                </div>

                <div className="kundli-sec-side-item w-full ">
                    <div className="text-black max-w-3xl mx-auto mt-2 p-4 bg-purple-100 border-2 border-purple-500 shadow-md rounded-md">
                        <h2 className="text-2xl text-center font-semibold mb-6">Get Ruling Number Predictions</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block font-semibold mb-1">
                                    Name <span className="text-purple-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter Your Name "
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-1 border placeholder:text-sm rounded focus:outline-none focus:ring focus:border-purple-400"
                                    required
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block font-semibold mb-1">
                                    Date <span className="text-purple-600 font-bold">(DD/MM/YYYY) *</span>
                                </label>
                                <div className="flex space-x-2">
                                    <input
                                        type="number"
                                        name="day"
                                        placeholder="Day"
                                        value={formData.day}
                                        onChange={handleChange}
                                        className="w-1/3 px-4 py-1 placeholder:text-sm border rounded focus:outline-none focus:ring focus:border-purple-400"
                                        required
                                    />
                                    <input
                                        type="number"
                                        name="month"
                                        placeholder="Month"
                                        value={formData.month}
                                        onChange={handleChange}
                                        className="w-1/3 px-4 py-1 border placeholder:text-sm rounded focus:outline-none focus:ring focus:border-purple-400"
                                        required
                                    />
                                    <input
                                        type="number"
                                        name="year"
                                        placeholder="Year"
                                        value={formData.year}
                                        onChange={handleChange}
                                        className="w-1/3 px-4 py-1 border placeholder:text-sm rounded focus:outline-none focus:ring focus:border-purple-400"
                                        required
                                    />
                                </div>
                            </div>

                       

                            <div className="flex space-x-4 justify-center">
                                <button onClick={gotoNumero}
                                    type="submit"
                                    className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-full shadow"
                                >
                                    SUBMIT
                                </button>
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-full shadow"
                                >
                                    RESET
                                </button>
                            </div>
                        </form>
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





