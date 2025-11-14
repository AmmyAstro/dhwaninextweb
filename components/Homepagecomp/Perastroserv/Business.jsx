'use client';
import { useState } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { IoCall, IoVideocam } from "react-icons/io5";
import Sumout from './Sumout';
import Astrolo from '../Consultations/Concompo/Astrolog';
import Forminp from '../Consultations/Concompo/Forminp';
import CustomButton from '@/components/Custom/CustomButton';

export default function Business() {
    const [showPopup, setShowPopup] = useState(true);
    const [showConsultPage, setShowConsultPage] = useState(true);
    const [showAstroPage, setShowAstroPage] = useState(false);
    const [showSumoutPage, setShowSumoutPage] = useState(false);
    const [selectedMuhurta, setSelectedMuhurta] = useState('');

    const router = useRouter();


    const handleContinue = () => {
        setShowPopup(false);
    };

    const handleNextClick = () => {
        if (!selectedMuhurta || selectedMuhurta === 'Choose an option') {
            toast.error('Please select a required Muhurat option!');
            return;
        }
        setShowConsultPage(false);
        setShowAstroPage(true);
        setShowSumoutPage(false);
    };

    const handleNextToSummary = () => {
        setShowConsultPage(false);
        setShowAstroPage(false);
        setShowSumoutPage(true);
    };

    const handleGoBack = () => {
        setShowConsultPage(true);
        setShowAstroPage(false);
        setShowSumoutPage(false);
    };

    return (
        <div className="relative w-full">
            {showPopup && (
                <div className="fixed inset-0 z-50 bg-[#00000062] bg-opacity-15 flex items-center justify-center">
                    <div className="bg-white border-2 border-purple-300 rounded-lg shadow-lg p-3 md:p-6 w-[90%] md:w-[50%] text-center">
                        <div className="flex flex-col md:flex-row items-center gap-5">
                            <Image
                                src="/ds-img/buisness.png"
                                alt="Legal Consultation"
                                width={100}
                                height={100}
                                unoptimized
                                className="w-[8rem] rounded-lg h-[8rem]"
                            />
                            <div className="flex flex-col gap-2 text-black text-sm items-start">
                                <span className='flex flex-col md:flex-row justify-between items-start w-full'>
                                    <h5 className="text-sm md:text-base font-semibold">Business Consultation</h5>
                                    <span className="text-sm md:text-base font-semibold">Duration : 20min</span>
                                </span>
                                <span className='flex items-center gap-3 text-sm md:text-base font-semibold'>
                                    <h4>Fee :</h4><h5>[RS 200 / min]</h5>
                                </span>
                                <p className='text-start'> A strong Business Management System guided by astrological insights can serve as the backbone of a successful organization.
                                    Many businesses struggle to scale due to the absence of structured strategies aligned with favorable planetary periods and a lack
                                    of accountability mechanisms rooted in astrological timing and compatibility.</p>
                            </div>
                        </div>
                        <button aria-label="Continue to Business Consultation"
                            onClick={handleContinue}
                            className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold px-3 text-sm md:px-6 py-2 rounded-lg shadow"
                        >
                            Continue
                        </button>
                    </div>
                </div>
            )}

            <div className={`bg-yellow-50 min-h-screen flex items-start justify-center  p-4 md:p-6 w-full ${showPopup ? 'blur-sm pointer-events-none' : ''}`}>
                <div className="bg-white shadow-lg rounded-lg flex flex-col w-full max-w-6xl overflow-hidden">

                    {showConsultPage && (
                        <div className="flex flex-col gap-4 conslut-main">
                            <div className="consult-page relative flex flex-col md:flex-row w-full md:h-screen md:overflow-hidden">
                                <div className="md:w-1/2 w-full p-4 md:p-6 flex items-start justify-center sticky top-0 left-0 md:h-screen bg-white z-10">
                                    <Image
                                        src="/ds-img/buisness.png"
                                        alt="Legal Consultation"
                                        width={100}
                                        height={100}
                                        unoptimized
                                        className="w-[25rem] rounded-lg md:h-[25rem] h-[16rem]"
                                    />
                                </div>

                                <div className="md:w-1/2 w-full md:h-screen overflow-y-scroll p-4 md:p-6 right-det">
                                    <h1 className="md:text-2xl text-xl font-bold text-gray-800 mb-2">Business Consultation</h1>
                                    <p className="md:text-xl text-base font-semibold text-gray-700 mb-2">₹2,511.00 – ₹4,111.00</p>
                                    <div className="text-gray-700 md:mb-6 mb-3 text-xs md:text-sm bg-yellow-50 px-3 py-2 rounded-lg shadow-lg">
                                        <strong>For small and medium businesses (SMEs), growth is more than just increasing revenue—it
                                            requires structured management, strategic decision-making, and scalable processes. </strong>
                                        <p>Many businesses struggle to scale due to the absence of structured strategies aligned with favorable planetary
                                            periods and a lack of accountability mechanisms rooted in astrological timing and compatibility.</p>
                                    </div>


                                    <div className="mb-4 flex flex-col md:flex-row items-center justify-between">
                                        <label className="block text-gray-700 text-sm md:text-base font-semibold mb-2">Select Your Required Consultation :</label>
                                        <select className="w-full text-xs md:text-sm text-black border border-gray-300 rounded-lg p-1" value={selectedMuhurta}
                                            onChange={(e) => setSelectedMuhurta(e.target.value)}>
                                            <option>Choose an option</option>
                                            <option> New Business Launch Consultation</option>
                                            <option>Business Partnership Compatibility</option>
                                            <option> Auspicious Dates for Business Activities</option>
                                            <option>Financial Growth & Risk Analysis</option>
                                            <option> Location & Office Setup Consultation</option>
                                            <option>Others</option>

                                        </select>
                                    </div>

                                    <div className="bg-yellow-50 py-4 px-4 rounded-lg text-gray-800 md:space-y-4 space-y-2">
                                        <h2 className="md:text-base text-sm font-semibold flex items-center gap-2">

                                            What You Will Receive:
                                        </h2>
                                        <ul className="list-disc text-xs md:text-sm list-inside space-y-2 ">
                                            <li>Astrological Business Compatibility Report</li>
                                            <li>Auspicious Timing for Key Decisions.</li>
                                            <li>Risk Assessment Based on Planetary Periods</li>
                                            <li>Personalized astrological remedies and practical advice to enhance decision-making and remove business obstacles.</li>
                                        </ul>
                                    </div>
                                    <div className="bg-yellow-50 shadow-lg py-4 px-4 rounded-lg text-gray-800 space-y-2">
                                        <h2 className="md:text-base text-sm font-semibold flex items-center gap-2">

                                            Why you need Buisness astrology consultation:
                                        </h2>
                                        <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                            <li> Business Feels Stuck & Directionless</li>
                                            <li>Unstructured Processes & Inconsistent Operations</li>
                                            <li>Struggling Leadership & Decision-Making</li>
                                            <li>To Optimized business processes that lead to greater consistency and scalability.</li>
                                            <li> Ineffective Business Planning & Execution </li>
                                        </ul>
                                    </div>


                                    <div className="grid grid-cols-2 gap-5">
                                        <CustomButton aria-label="Book your Audio consultation"
                                            onClick={handleNextClick}
                                            className=" flex items-center gap-2  next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                                        > <IoCall className="text-2xl" />

                                            <span className='text-xs md:text-sm'>Book your Audio <br /> consultation</span>
                                        </CustomButton>
                                        <CustomButton aria-label="Book your Video consultation"
                                            onClick={handleNextClick}
                                            className="flex items-center gap-2 next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                                        ><IoVideocam className="text-2xl" />

                                            <span className='text-xs md:text-sm'>Book your Video <br /> consultation </span>
                                        </CustomButton></div>
                                </div>
                            </div>
                            <div className="p-4 bg-white text-black text-sm w-[90%] place-self-center shadow-lg ">
                                <h2 className="md:text-2xl text-base font-semibold mb-2">Service Details</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b text-sm md:text-sm pb-4 mb-4">
                                    <div className=" py-2 px-3 bg-yellow-50 rounded-lg">
                                        <div className="flex justify-between py-2 g">
                                            <span className="text-gray-600">Service Mode</span>
                                            <span className="font-semibold">Online</span>
                                        </div>
                                        <div className="flex justify-between py-2 ">
                                            <span className="text-gray-600">Service Location</span>
                                            <span className="font-semibold">Worldwide</span>
                                        </div>
                                    </div>
                                    <div className=" py-2 px-3 bg-yellow-50 rounded-lg">
                                        <div className="flex justify-between py-2 ">
                                            <span className="text-gray-600">Payment Mode</span>
                                            <span className="font-semibold">Online</span>
                                        </div>
                                        <div className="flex justify-between py-2 ">
                                            <span className="text-gray-600">Language</span> 
                                            <span className="font-semibold">English, Hindi, Marathi</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-gray-800 mb-1 md:text-base text-sm">
                                    We provide remedies and solutions for health related issues through astrology.
                                </p>
                                <p className="text-gray-800 mb-4 md:text-base text-sm">
                                    A qualified Medical practitioner, with a deep knowledge of Astrology can practice Medical Astrology to benefit humanity with Vedic and Medical Science.
                                </p>

                            </div>
                            <div className="max-w-5xl mx-auto px-4 py-10 text-gray-800 text-sm">
                                <h1 className="text-xl font-semibold mb-4">
                                    Astrology is often believed by some to provide insights into various aspects of life, including business growth, decision-making, and leadership strategy.                                </h1>
                                <p className="mb-4 text-gray-700">
                                    While astrology is not a substitute for business acumen or professional consulting, many entrepreneurs and business leaders turn to astrological insights to support their strategic planning, risk assessment, and timing of key decisions. Here are some business-related challenges where astrology is often consulted for additional guidance:                                </p>
                                <ul className="space-y-4 list-disc list-inside">
                                    <li>
                                        <span className="font-bold">New Business Ventures:</span> Entrepreneurs may consult astrologers to determine the most auspicious time to launch a new business. Planetary alignments are believed to influence the success, momentum, and long-term sustainability of a startup.
                                    </li>
                                    <li>
                                        <span className="font-bold">Partnership Compatibility:</span>Before entering into business partnerships, individuals often seek astrological compatibility analysis to evaluate alignment in working styles, financial goals, and mutual trust—helping to prevent future conflicts.
                                    </li>
                                    <li>
                                        <span className="font-bold">Business Expansion & Investment:</span> Business owners may look for favorable planetary periods before investing in expansion, opening new branches, or entering new markets. Astrological insights are used to assess financial risks and growth opportunities.
                                    </li>
                                    <li>
                                        <span className="font-bold">Financia l Challenges & Recovery:</span> During periods of financial downturn or instability, astrology can be consulted to understand planetary causes behind challenges and to suggest corrective timing and remedies for recovery.
                                    </li>
                                    <li>
                                        <span className="font-bold">Property & Office Setup Decisions:</span> Choosing the right location or direction for offices and business operations is sometimes guided by astrology and Vastu. This is believed to influence prosperity, employee harmony, and overall energy flow.
                                    </li>
                                    <li>
                                        <span className="font-bold">Leadership & Role Assignment:</span> Astrology may be used to assess the leadership qualities of founders or key personnel and guide decisions regarding role allocation and team restructuring for better alignment and productivity.
                                    </li>
                                    <li>
                                        <span className="font-bold">Client & Market Timing:</span> Astrological timing (Muhurta) is often used to determine favorable days for product launches, marketing campaigns, contract signings, and other critical business milestones.
                                    </li>
                                    <li>
                                        <span className="font-bold">Crisis Management and Recovery Strategy:</span> In the case of internal or external disputes, astrological advice may help in choosing the right time for negotiations or mediations, potentially leading to smoother resolutions.
                                    </li>
                                </ul>
                            </div>   
                        </div>
                    )}

                    {showAstroPage && (
                        <div className="astro-page w-full flex  items-center justify-center place-self-center text-black">
                            <div className="flex flex-col gap-5 w-[80%] items-center justify-center place-self-center py-5">

                                <Astrolo />

                                <Forminp />
                                <div className="flex justify-between items-center pt-4 border-t text-sm md:text-sm place-self-end gap-10">
                                    <CustomButton aria-label="Go Back" variant={"red"} onClick={handleGoBack} className="text-blue-800 font-semibold flex items-center gap-1 hover:underline">
                                        ← Go Back
                                    </CustomButton>
                                    <CustomButton aria-label="Next to Summary" variant={"green"} onClick={handleNextToSummary} className="px-2 py-2 text-xl">
                                        Next: <span className="font-bold">Summary</span> →
                                    </CustomButton>

                                </div>
                            </div>
                        </div>
                    )}

                    {showSumoutPage && (
                        <Sumout />
                    )}

                </div>
            </div>
        </div>
    );
}
