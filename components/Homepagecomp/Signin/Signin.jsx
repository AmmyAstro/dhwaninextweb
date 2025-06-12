'use client';
import Image from 'next/image';
import React, { useState } from 'react';
import { RxCrossCircled } from "react-icons/rx";
const SignInModal = ({ onClose }) => {
    const [phone, setPhone] = useState('');

    const handleGetOTP = () => {
        // Add OTP logic here
        alert(`OTP sent to ${phone}`);
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-[#00000079] bg-opacity-50 z-50">
            <div className="flex flex-col bg-white  rounded-lg shadow-lg w-full max-w-2xl overflow-hidden text-black">
                <div className="con-crx relative py-4 flex items-center border-b-white  justify-center px-5 bg-[#3f1069] ">
                    <span className=' text-center place-self-center text-white text-xl font-semibold'>Continue with Mobile</span>
                    <RxCrossCircled onClick={onClose}
                        className='text-white absolute right-[30px] place-content-end font-bold text-xl' />
                </div>
                <div className="bg-white flex  shadow-lg w-full max-w-2xl overflow-hidden text-black">

                    <div className="bg-[#3f1069] text-white w-2/5 flex flex-col items-center justify-start p-8">
                        <Image src="/ds-img/logo.webp" alt="Dhwani Astro Logo" height={100} width={100} className="w-38 h-15 mb-4" />
                        <h2 className="text-xl font-bold text-center">Welcome to Dhwani Astro</h2>
                        <p className="text-xs mt-2 text-center">Please sign-in to create your account and start the journey</p>
                    </div>


                    <div className="w-3/5 p-8 flex flex-col justify-center">
                        <h3 className="text-xl font-semibold text-center mb-2">Sign-in as Customer</h3>
                        <p className="text-center text-sm text-gray-600 mb-6">
                            You will receive a 4 digit code for verification
                        </p>

                        <label className="text-sm mb-1">Enter your phone number</label>
                        <div className="flex items-center  rounded overflow-hidden gap-3">
                            <span className="bg-gray-100 px-3 py-2 flex items-center text-sm border border-gray-200 rounded-lg shadow-lg">
                                🇮🇳 +91
                            </span>
                            <input
                                type="tel"
                                maxLength={10}
                                className="flex-1 px-3 py-2 outline-none focus-none border border-gray-200 rounded-lg shadow-lg"
                                placeholder="10 Digits mobile number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>

                        <button
                            className="mt-6 bg-yellow-400 hover:bg-yellow-500 w-[70%] place-self-center text-black font-semibold py-2 rounded-full"
                            onClick={handleGetOTP}
                        >
                            GET OTP
                        </button>

                        <p className="text-xs text-center mt-4 text-gray-500">
                            By Signing up, you agree to our{' '}
                            <a href="#" className="text-blue-600 underline">Terms of Use</a> and{' '}
                            <a href="#" className="text-blue-600 underline">Privacy Policy</a>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SignInModal;
