"use client";

import Image from 'next/image';
import React, { useState,useRef,useEffect } from 'react';
import toast from 'react-hot-toast';
import { RxCrossCircled } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";

import {
    sendOtpRequest,
    verifyOtpSuccess,
    verifyOtpRequest,
    resetStatusCode,
} from "@/app/redux/reducer/auth/authSlice";
import { localStorageHelper } from "@/src/helpers/localStorageHelper";

const SignInModal = ({ onClose }) => {
    const dispatch = useDispatch();
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState(["", "", "", ""]);
    const { isLoggedIn, user, token, otpSent, loading, error, statusCode,otpnumber } =
        useSelector((state) => state.auth);

    const handleChange = (e, index) => {
        const value = e.target.value.replace(/\D/, "");
        if (!value) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (index < 3) {
            document.getElementById(`otp-${index + 1}`)?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace") {
            if (otp[index]) {
                const newOtp = [...otp];
                newOtp[index] = "";
                setOtp(newOtp);
            } else if (index > 0) {
                document.getElementById(`otp-${index - 1}`)?.focus();
            }
        }
    };

    const handleGetOTP = () => {
        if (!/^\d{10}$/.test(phone)) {
            toast.error("Please enter a valid 10-digit mobile number!");
        } else {
            const gmail="akash@gmail.com";
            const name="Guest";
            const phonenumber=phone;
            dispatch(sendOtpRequest({ name,phonenumber,gmail }));
            toast.success("OTP sent successfully!", {
                position: "top-center",
            });
        }
    };

    const handleVerifyOTP = () => {
        if (!/^\d{4}$/.test(otp.join(""))) {
            toast.error("Please enter a valid 4-digit OTP!");
            return;
        }
        if (otp.join("") === "") {
            toast.error("Please enter the OTP received.");
            return;
        }
        dispatch(verifyOtpRequest({ phone, otp: otp.join(""), otpnumber }));
    };
    useEffect(() => {

        
        if (statusCode === 200) {
            toast.success("OTP verified successfully!", {
                position: "top-center",
            });

 dispatch(resetStatusCode());
            onClose();
            localStorageHelper.setItem("user", '1');
            
        } else if (statusCode === 201) {
            toast.error("Please Enter Valid OTP!", {
                position: "top-center",
            });
            dispatch(resetStatusCode());
        }
    });

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-[#00000079] bg-opacity-50 z-50">
            <div className="flex flex-col w-full max-w-2xl overflow-hidden text-black bg-white rounded-lg shadow-lg">
                <div className="relative py-4 flex items-center justify-center bg-[#3f1069]">
                    <span className="text-xl font-semibold text-white">
                        Continue with Mobile  
                    </span>
                    <RxCrossCircled
                        onClick={onClose}
                        className="text-white absolute right-[30px] cursor-pointer text-xl"
                    />
                </div>

                <div className="flex w-full bg-white shadow-lg">
                    {/* Left Side */}
                    <div className="bg-[#3f1069] text-white w-2/5 flex flex-col items-center justify-start p-8">
                        <Image
                            src="/ds-img/logo.webp"
                            alt="Dhwani Astro Logo"
                            height={100}
                            width={100}
                            className="mb-4 w-38 h-15"
                        />
                        <h2 className="text-xl font-bold text-center">
                            Welcome to Dhwani Astro  {otpnumber}
                        </h2>
                        <p className="mt-2 text-xs text-center">
                            Please sign-in to create your account and start the journey
                        </p>
                    </div>

                    {/* Right Side */}
                    {!otpSent && (
                        <div className="flex flex-col items-center justify-center w-3/5 gap-2 p-8">
                            <h3 className="text-xl font-semibold text-center">
                                Sign-in as Customer
                            </h3>
                            <p className="text-sm text-center text-gray-600">
                                You will receive a 4 digit code for verification
                            </p>

                            <label className="mt-1 mb-1 text-sm">
                                Enter your phone number
                            </label>
                            <div className="flex items-center gap-3 rounded">
                                <span className="flex items-center px-3 py-2 text-sm bg-gray-100 border border-gray-200 rounded-lg shadow-lg">
                                    🇮🇳 +91
                                </span>
                                <input
                                    type="tel"
                                    maxLength={10}
                                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg shadow-lg outline-none"
                                    placeholder="10 Digits mobile number"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                />
                            </div>

                            <button
                                className={`mt-4 w-[70%] text-black font-semibold py-2 rounded-full ${loading
                                        ? "bg-yellow-300 cursor-not-allowed"
                                        : "bg-yellow-400 hover:bg-yellow-500"
                                    }`}
                                onClick={handleGetOTP}
                                disabled={loading}
                            >
                                {loading ? "Sending OTP..." : "GET OTP"}
                            </button>

                            <p className="mt-4 text-xs text-center text-gray-500">
                                By Signing up, you agree to our{" "}
                                <a href="#" className="text-blue-600 underline">
                                    Terms of Use
                                </a>{" "}
                                and{" "}
                                <a href="#" className="text-blue-600 underline">
                                    Privacy Policy
                                </a>
                            </p>
                        </div>
                    )}

                    {otpSent && (
                        <div className="flex flex-col items-center justify-center w-3/5 gap-4 p-8 otp">
                            <div className='text-base font-semibold'><span>OTP sent successfully to</span> <span className='text-base font-bold'>+91- {phone}</span> </div>
                            <div className="flex mt-4 space-x-4">
                             
                                    <input
                                        key={index}
                                        id={`otp-${index}`}
                                        type="text"
                                        maxLength="1"
                                        value={digit}
                                        onChange={(e) => handleChange(e, index)}
                                        onKeyDown={(e) => handleKeyDown(e, index)}
                                        className="w-12 h-12 text-lg text-center border-2 border-gray-200 rounded-lg shadow focus:outline-none"
                                    />

<input
                                        key={index}
                                        id={`otp-${index}`}
                                        type="text"
                                        maxLength="1"
                                        value={digit}
                                        onChange={(e) => handleChange(e, index)}
                                        className="w-12 h-12 text-lg text-center border-2 border-gray-200 rounded-lg shadow focus:outline-none"
                                    />

<input
                                        key={index}
                                        id={`otp-${index}`}
                                        type="text"
                                        maxLength="1"
                                        value={digit}
                                        onChange={(e) => handleChange(e, index)}
                                        className="w-12 h-12 text-lg text-center border-2 border-gray-200 rounded-lg shadow focus:outline-none"
                                    />
                                     <input
                                        key={index}
                                        id={`otp-${index}`}
                                        type="text"
                                        maxLength="1"
                                        value={digit}
                                        onChange={(e) => handleChange(e, index)}
                                        className="w-12 h-12 text-lg text-center border-2 border-gray-200 rounded-lg shadow focus:outline-none"
                                    />
                                    
                              
                            </div>

                            <button
                                className={`mt-4 w-[70%] text-black font-semibold py-2 rounded-full ${loading
                                        ? "bg-yellow-300 cursor-not-allowed"
                                        : "bg-yellow-400 hover:bg-yellow-500"
                                    }`}
                                onClick={handleVerifyOTP}
                                disabled={loading}
                            >
                                Verify OTP
                            </button>

                            <div className="flex items-center mt-4 space-x-4">
                                <span className="text-green-600 font-sm">
                                    Resend OTP available
                                </span>
                                <span className="text-red-400">10s</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SignInModal;
