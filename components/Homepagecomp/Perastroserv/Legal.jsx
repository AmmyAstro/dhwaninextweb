'use client';
import { useState } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { IoCall, IoVideocam } from "react-icons/io5";
import Sumout from './Sumout';

export default function Legal() {
    const [showPopup, setShowPopup] = useState(true);
    const [showConsultPage, setShowConsultPage] = useState(true); // New state for consult page
    const [showAstroPage, setShowAstroPage] = useState(false);
    const [showSumoutPage, setShowSumoutPage] = useState(false); // Fixed typo in state name
    const [selectedMuhurta, setSelectedMuhurta] = useState('');

    const router = useRouter();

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
        muhurta: selectedMuhurta,
    });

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
                                src="/ds-img/legal-astro.jpg"
                                alt="Legal Consultation"
                                width={100}
                                height={100}
                                unoptimized
                                className="w-[8rem] rounded-lg h-[8rem]"
                            />
                            <div className="flex flex-col gap-2 text-black text-sm items-start">
                                <span className='flex flex-col md:flex-row justify-between items-center w-full'>
                                    <h5 className="text-sm md:text-base font-semibold">Legal Case Consultation</h5>
                                    <span className="text-sm md:text-base font-semibold">Duration : 20min</span>
                                </span>
                                <span className='flex items-center gap-3 text-sm md:text-base font-semibold'>
                                    <h4>Fee :</h4><h5>[RS 200 / min]</h5>
                                </span>
                                <p className='text-start'> We understand the importance of privacy when dealing with legal matters.
                                    Our platform ensures that all your consultations are confidential and secure, giving you peace of mind as you discuss your legal concerns.</p>
                            </div>
                        </div>
                        <button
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
                        <div className="flex flex-col gap-4">
                            <div className="consult-page relative flex flex-col md:flex-row w-full md:h-screen md:overflow-hidden">
                                <div className="md:w-1/2 w-full p-4 md:p-6 flex items-start justify-center sticky top-0 left-0 md:h-screen bg-white z-10">
                                    <Image
                                        src="/ds-img/legal-astro.jpg"
                                        alt="Legal Consultation"
                                        width={100}
                                        height={100}
                                        unoptimized
                                        className="w-[25rem] rounded-lg md:h-[25rem] h-[16rem]"
                                    />
                                </div>

                                <div className="md:w-1/2 w-full md:h-screen overflow-y-scroll p-4 md:p-6 right-det">
                                    <h1 className="md:text-2xl text-xl font-bold text-gray-800 mb-2">Legal Case Consultation</h1>
                                    <p className="md:text-xl text-base font-semibold text-gray-700 mb-2">₹2,511.00 – ₹4,111.00</p>
                                    <div className="text-gray-700 md:mb-6 mb-3 text-xs md:text-sm bg-yellow-50 px-3 py-2 rounded-lg shadow-lg">
                                        <strong>Legal consultations are crucial for understanding your rights and obligations under the law. </strong>
                                        <p>Don’t let legal issues overwhelm you. Consult best Lawyers at our convenience and take the first step towards
                                            resolving your legal matters efficiently and effectively.</p>
                                    </div>

                                    <div className="mb-4 flex flex-col md:flex-row items-center justify-between">
                                        <label className="block text-sm md:text-base text-gray-700 font-semibold mb-2">Select Your Required Consultation :</label>
                                        <select className="w-full text-xs md:text-sm text-black border border-gray-300 rounded-lg p-1" value={selectedMuhurta}
                                            onChange={(e) => setSelectedMuhurta(e.target.value)}>
                                            <option>Choose an option</option>
                                            <option>Divorce & Child Custody</option>
                                            <option>Property & Real Estate</option>
                                            <option>Cheque Bounce & Money Recovery</option>
                                            <option>Employment Issues</option>
                                            <option>Civil Matters</option>
                                            <option>Cyber Crime</option>
                                            <option>DEBT RECOVERY TRIBUNAL MATTERS</option>
                                            <option>Banking loan Recovery issues, Bank account freeze</option>
                                            <option>CBI Related matters</option>
                                            <option>Service Matters, CAT</option>
                                            <option>Company & Start-Ups</option>
                                            <option>Others</option>

                                        </select>
                                    </div>

                                    <div className="bg-yellow-50 py-4 px-4 rounded-lg text-gray-800 md:space-y-4 space-y-2">
                                        <h2 className="md:text-base text-sm font-semibold flex items-center gap-2">
                                            What You Will Receive:
                                        </h2>
                                        <ul className="list-disc list-inside space-y-2 text-xs md:text-sm">
                                            <li>Get expert advice on property disputes, title verification, lease agreements, and real estate transactions.</li>
                                            <li> Receive guidance on criminal cases, FIR registration, bail applications, and court proceedings.</li>
                                            <li>Seek advice on civil disputes, consumer rights, recovery of dues, and other civil matters</li>
                                        </ul>
                                    </div>

                                    <div className="grid grid-cols-2 gap-5">
                                        <button
                                            onClick={handleNextClick}
                                            className=" flex items-center gap-2  next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                                        >
                                            <IoCall className="text-2xl" />
                                            <span className='text-xs md:text-sm'>Book your Audio <br /> consultation</span>
                                        </button>
                                        <button
                                            onClick={handleNextClick}
                                            className="flex items-center gap-2 next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                                        ><IoVideocam className="text-2xl" />

                                            <span className='text-xs md:text-sm'>Book your Video <br /> consultation </span>
                                        </button></div>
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
                                    Astrology is often believed by some to provide insights into various aspects of life, including <span className="font-bold">legal matters and issues</span>.
                                </h1>
                                <p className="mb-4 text-gray-700">
                                    While astrology is not a substitute for legal advice or professional expertise, some individuals turn to astrological insights for guidance or additional perspectives. Here are some legal problems where astrology is sometimes considered to offer insights.
                                </p>
                                <ul className="space-y-4 list-disc list-inside">
                                    <li>
                                        <span className="font-bold">Court Cases:</span> People seeking astrological insights for court cases may consult astrologers to analyze the positions of planets at the time of trial. They believe that planetary influences might affect the overall environment of the courtroom and the possible outcome of the case.
                                    </li>
                                    <li>
                                        <span className="font-bold">Legal Disputes:</span> When individuals face legal conflicts, they may consult astrologers to gain insights into potential outcomes. Astrology enthusiasts believe that planetary positions at the time of the dispute could provide information about the underlying dynamics and possible resolutions.
                                    </li>
                                    <li>
                                        <span className="font-bold">Property Disputes:</span> Astrology could be consulted for insights into property-related legal conflicts. For instance, individuals might inquire about auspicious times for negotiations, settlements, or even property transactions that could help resolve disputes.
                                    </li>
                                    <li>
                                        <span className="font-bold">Criminal Cases:</span> Some people turn to astrology to understand criminal cases. They may seek guidance on how planetary influences could impact the investigation, trial, and possible sentencing, offering a unique perspective.
                                    </li>
                                    <li>
                                        <span className="font-bold">Divorce Proceedings:</span> Individuals undergoing divorce might consult astrologers for insights into the timing and potential outcomes of divorce proceedings. They may inquire about auspicious times to initiate the legal process and anticipate potential settlements.
                                    </li>
                                    <li>
                                        <span className="font-bold">Child Custody Battles:</span> Parents involved in child custody battles might seek astrological insights for guidance. They may inquire about favorable times to present their case, helping them anticipate possible outcomes related to custody arrangements.
                                    </li>
                                    <li>
                                        <span className="font-bold">Contractual Issues:</span> People dealing with contractual disputes might consult astrologers for insights into the validity of agreements. They may inquire about favorable times for negotiations, signing contracts, or even settling disputes.
                                    </li>
                                    <li>
                                        <span className="font-bold">Business Partnerships:</span> Astrology could be used to assess the compatibility between business partners and anticipate potential conflicts. Entrepreneurs might seek insights into how planetary influences might affect their collaborative ventures.
                                    </li>
                                    <li>
                                        <span className="font-bold">Employment Disputes:</span> Individuals facing employment-related legal conflicts might inquire about astrological insights. They could seek guidance on the potential resolution of workplace disputes and the likelihood of success.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    )}

                    {showAstroPage && (
                        <div className="astro-page w-full flex  items-center justify-center place-self-center text-black">
                            <div className="flex flex-col gap-5 w-[80%] items-center justify-center place-self-center py-5">
                                <div className="flex flex-col w-full ">
                                    <h5 className='text-xl font-semibold py-2'>Basic Details :</h5>
                                    <form className="space-y-4 grid md:grid-cols-2 ">
                                        <div className="flex flex-col items-start justify-between">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Your Name <span className="text-red-500">*</span></label>
                                            <input value={formData.namee}
                                                onChange={(e) => setFormData({ ...formData, namee: e.target.value })} type="text" placeholder="Write your good name" className="w-[100%] md:w-[70%] border border-gray-300 rounded-lg p-1 placeholder:text-gray-400 placeholder:text-sm" required />
                                        </div>

                                        <div className="flex flex-col items-start justify-between">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Date of Birth <span className="text-red-500">*</span></label>
                                            <input value={formData.dob}
                                                onChange={(e) => setFormData({ ...formData, dob: e.target.value })} type="date" className="text-sm text-black w-[100%] md:w-[70%] border border-gray-300 rounded-lg p-1" required />
                                        </div>

                                        <div className="flex flex-col items-start justify-between">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Time of Birth <span className="text-red-500">*</span></label>
                                            <input value={formData.tob}
                                                onChange={(e) => setFormData({ ...formData, tob: e.target.value })} type="time" className="w-[100%] md:w-[70%] border border-gray-300 rounded-lg p-1" required />
                                        </div>

                                        <div className="flex flex-col items-start ">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Place of Birth <span className="text-red-500">*</span></label>
                                            <input value={formData.pob}
                                                onChange={(e) => setFormData({ ...formData, pob: e.target.value })} type="text" placeholder="Write City/Town, State, Country of Birth" className="w-[100%] md:w-[70%] border border-gray-300 rounded-lg p-1 placeholder:text-gray-400 placeholder:text-sm" required />
                                        </div>

                                        <div className="flex flex-col  items-start ">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Email Address <span className="text-red-500">*</span></label>
                                            <input value={formData.mail}
                                                onChange={(e) => setFormData({ ...formData, mail: e.target.value })} type="email" placeholder="Enter your email address" className="placeholder:text-sm w-[100%] md:w-[70%] border border-gray-300  rounded-md p-1" required />
                                        </div>
                                        <div className="flex flex-col">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Phone Number <span className="text-red-500">*</span></label>
                                            <div className="flex">
                                                <select className="border border-gray-300  rounded-l-md p-1 text-sm bg-white">
                                                    <option value="+91">🇮🇳</option>
                                                </select>
                                                <input value={formData.num}
                                                    onChange={(e) => setFormData({ ...formData, num: e.target.value })} type="text" placeholder="081234 56789" className=" placeholder:text-sm w-[100%] md:w-[70%] border border-gray-300  border-l-0 rounded-r-md p-1" required />
                                            </div>
                                        </div>

                                        <div className="space-y-2 text-sm md:text-sm">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Native Gender <span className="text-red-500">*</span></label>
                                            <div className="flex flex-col gap-2">
                                                {["Male", "Female", "Others"].map(gender => (
                                                    <label key={gender} className="flex items-center gap-2">
                                                        <input value={formData.gender}
                                                            onChange={(e) => setFormData({ ...formData, gender: e.target.value })} type="radio" className="border  border-gray-300 form-checkbox  rounded" required />
                                                        {gender}
                                                    </label>
                                                ))}
                                            </div>
                                        </div>



                                        <div className="flex flex-col">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Native Place Of Birth <span className="text-red-500">*</span></label>
                                            <input value={formData.npb}
                                                onChange={(e) => setFormData({ ...formData, npb: e.target.value })} type="text" placeholder="Please fill your place of Birth" className="placeholder:text-sm w-[100%] md:w-[70%] border border-gray-300  rounded-md p-1" required />
                                        </div>
                                        <div className="flex flex-col">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Native Current City <span className="text-red-500">*</span></label>
                                            <input value={formData.ncc}
                                                onChange={(e) => setFormData({ ...formData, ncc: e.target.value })} type="text" placeholder="please fill current city" className="placeholder:text-sm w-[100%] md:w-[70%] border border-gray-300  rounded-md p-1" required />
                                        </div>

                                        <div className="flex flex-col text-sm md:text-sm">
                                            <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Your Detailed Concern <span className="text-red-500">*</span></label>
                                            <textarea value={formData.txt}
                                                onChange={(e) => setFormData({ ...formData, txt: e.target.value })} rows="4" className=" placeholder:text-sm border border-gray-300  rounded-md p-1" placeholder="Enter your text here....."></textarea>
                                        </div>

                                    </form>

                                </div>
                                <div className="flex flex-col">
                                    <h5 className="text-xl text-black py-3 text-center font-semibold">Select Best Astrologers for Legal Case Consultation</h5>
                                    <div className="grid md:grid-cols-4 grid-cols-2 gap-3">
                                        {[1, 2, 3, 4].map((_, i) => (
                                            <div key={i} className="border border-purple-200 flex flex-col md:flex-row items-center gap-3 py-2 px-4 rounded-lg">
                                                <Image src="/ds-img/anvi.svg" width={80} height={80} unoptimized alt='astrologer image' className='rounded-full' />
                                                <div className="astro-name-exp flex flex-col items-center gap-1">
                                                    <h2 className="sm:mt-1 text-sm sm:text-base font-bold text-black">Tarot Anvi</h2>
                                                    <span className="flex flex-wrap justify-center items-center gap-1">
                                                        <p className="text-[10px] md:text-xs text-yellow-300 bg-[#0000087d] rounded-lg py-1 px-2 w-fit">Exp: 10+ Yrs</p>
                                                        <span className="text-[10px] md:text-xs text-yellow-300 flex gap-1 bg-[#0000088e] p-1 rounded-lg">1000 <h6>Orders</h6></span>
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-4 border-t text-sm md:text-sm place-self-end gap-10">
                                    <button onClick={handleGoBack} className="text-blue-800 font-semibold flex items-center gap-1 hover:underline">
                                        ← Go Back
                                    </button>
                                    <button onClick={handleNextToSummary} className="bg-green-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-green-900 flex items-center gap-1">
                                        Next: <span className="font-bold">Summary</span> →
                                    </button>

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
