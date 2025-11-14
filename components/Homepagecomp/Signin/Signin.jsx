"use client";

import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import {
  sendOtpRequest,
  verifyOtpRequest,
  resetStatusCode,
  sendRequestName,
} from "@/app/redux/reducer/auth/authSlice";
import { getUserFetch } from "@/app/redux/reducer/auth/userSlice";
import { useLanguage } from "@/app/context/LangContext";
import { useRouter } from "next/navigation";
import { cookieHelper } from "@/src/helpers/cookieHelper";
import { AlertLoading } from "@/app/common";
import dynamic from "next/dynamic";


const loadrx = (name) =>
  dynamic(() => import("react-icons/rx").then((mod) => mod[name]));

const RxCrossCircled = loadrx("RxCrossCircled");
  
const SignInModal = ({ onClose }) => {
  const { messages: t } = useLanguage();
  const dispatch = useDispatch();
  const router = useRouter();


  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [showWelcomePopup, setShowWelcomePopup] = useState(false);
  const [isReturning, setIsReturning] = useState(false);
  const [userName, setUserName] = useState("");

  const [type, setType] = useState("");

  const getOtpBtnRef = useRef(null);
  const getOtpvrRef = useRef(null);

  const { user, token, otpSent, loading, statusCode, otpnumber, updatenameCode, nameloading, usertype, showPopup } = useSelector(
    (state) => state.auth
  );


  useEffect(() => {



  }, [otpSent])



  const handleChange = (e, i) => {
    const value = e.target.value.replace(/\D/, "");
    if (!value) return;
    const updated = [...otp];
    updated[i] = value;
    setOtp(updated);
    if (i < otp.length - 1) document.getElementById(`otp-${i + 1}`)?.focus();
  };

  const handleKeyDown = (e, i) => {
    if (e.key === "Backspace") {
      const updated = [...otp];
      if (otp[i]) updated[i] = "";
      else if (i > 0) document.getElementById(`otp-${i - 1}`)?.focus();
      setOtp(updated);
    }
  };

  const handleKeyEnter = (e) => {
    if (e.key === "Enter" && getOtpBtnRef.current) {
      getOtpBtnRef.current.click();
    }
  };

  const handleKeyVerify = (e) => {
    if (e.key === "Enter" && getOtpvrRef.current) {
      getOtpvrRef.current.click();
    }
  };


  const handleGetOTP = () => {
    if (!/^\d{10}$/.test(phone)) {
      toast.error("Please enter a valid 10-digit mobile number!");
      return;
    }
    const otp = Math.floor(1000 + Math.random() * 9000);
    dispatch(sendOtpRequest({ name: "Guest", phonenumber: phone, gmail: "", otp }));
    toast.success("OTP sent successfully! (demo only)", { position: "top-center" });
  };

  const handleVerifyOTP = () => {
    const otpValue = otp.join("");
    if (!/^\d{4}$/.test(otpValue)) {
      toast.error("Please enter a valid 4-digit OTP!");
      return;
    }
    dispatch(verifyOtpRequest({ phonenumber: phone, otp: otpValue }));
  };

  useEffect(() => {
    if (statusCode === 200) {
      toast.success("OTP verified successfully!", { position: "top-center" });

      setType(usertype);
      dispatch(resetStatusCode());






      cookieHelper.set("access_token", token);
      cookieHelper.set("user_detail", user);
      dispatch(getUserFetch());

      setShowWelcomePopup(true);




    } else if (statusCode === 201) {
      toast.error("Please enter a valid OTP!", { position: "top-center" });
      dispatch(resetStatusCode());
    }
  }, [statusCode, token, user, dispatch, usertype]);

  useEffect(() => {
    if (updatenameCode === 202) {
      toast.success(`Welcome, ${userName}!`);
      setShowWelcomePopup(false);
      setType("");
      onClose();

    }
  }, [updatenameCode]);

  const handleupdatename = () => {
    try {
      if (!userName.trim()) {
        toast.error("Please enter your name");
        return;
      }

      dispatch(sendRequestName({
        name: userName || "",
        phonenumber: phone
      }))






    } catch (error) {

    }

  }
  const continuepop = () => {
    setType("");
    onClose();

  }

  const term = () => router.push("/privacyp");
  const privacy = () => router.push("/privacyp");


  return (
    <div className="flex flex-col w-full max-w-2xl overflow-hidden text-black bg-white rounded-lg shadow-lg relative">
      {!showPopup && (
        <div>



          <div className="relative py-4 flex items-center justify-center bg-[#3f1069]">
            <span className="text-xl font-semibold text-white">
              Continue With Mobile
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
                className="mb-4"
              />
              <h2 className="text-xl font-bold text-center">Welcome to Dhwani Astro</h2>
              <p className="mt-2 text-xs text-center">Please Sign In</p>
              <h2 className="text-xl font-bold text-center">OTP (for dev): {otpnumber} </h2>
            </div>

            {/* Right Side */}

            {
              otpSent === 1 &&
              <div className="flex flex-col items-center justify-center w-3/5 gap-3 p-8">
                <p className="text-base text-center text-gray-600">
                  You will receive a 4-digit code for verification
                </p>

                <label className="mt-1 mb-1 text-sm">Enter your phone number</label>
                <div className="flex items-center gap-3 rounded">
                  <span className="flex items-center px-3 py-2 text-sm bg-gray-100 border border-gray-200 rounded-lg shadow-lg">
                    🇮🇳 +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg placeholder:text-xs shadow-lg outline-none"
                    placeholder="10 Digits mobile number"
                    value={phone}
                    onKeyDown={handleKeyEnter}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      if (val.length <= 10) setPhone(val);
                    }}
                  />
                </div>

                <button aria-label="Get OTP"
                  className={`mt-4 w-[70%] text-black font-semibold py-2 rounded-full ${loading
                    ? "bg-yellow-300 cursor-not-allowed"
                    : "bg-yellow-400 hover:bg-yellow-500"
                    }`}
                  onClick={handleGetOTP}
                  disabled={loading}
                  ref={getOtpBtnRef}
                >
                  {loading ? "Sending OTP..." : "GET OTP"}
                </button>

                <div className="mt-4 text-xs text-center text-gray-500">
                  By Signing up, you agree to our{" "}
                  <span onClick={term} className="text-blue-600 underline cursor-pointer">
                    Terms of Use
                  </span>{" "}
                  and{" "}
                  <span onClick={privacy} className="text-blue-600 underline cursor-pointer">
                    Privacy Policy
                  </span>
                </div>
              </div>
            }



            {
              otpSent === 2 &&
              <div className="flex flex-col items-center justify-center w-3/5 gap-4 p-8">
                <div className="text-base font-semibold">
                  OTP sent successfully to <span className="font-bold">+91-{phone}</span>
                </div>
                <div className="flex mt-4 space-x-4">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      maxLength="1"
                      value={digit}
                      onKeyUp={handleKeyVerify}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      onChange={(e) => handleChange(e, index)}
                      className="w-12 h-12 text-lg text-center border-2 border-gray-200 rounded-lg shadow focus:outline-none"
                    />
                  ))}
                </div>

                <button aria-label="Verify OTP"
                  className={`mt-4 w-[70%] text-black font-semibold py-2 rounded-full ${loading
                    ? "bg-yellow-300 cursor-not-allowed"
                    : "bg-yellow-400 hover:bg-yellow-500"
                    }`}
                  onClick={handleVerifyOTP}
                  disabled={loading}
                  ref={getOtpvrRef}
                >
                  Verify OTP
                </button>
              </div>
            }


          </div>

        </div>
      )}

      {/* welcome popup */}

      {
        type === 1 &&
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[999999]">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-md text-center relative">


            <>
              <h2 className="text-2xl font-bold text-purple-700 mb-3">
                Welcome Back!
              </h2>
              <p className="text-gray-600 mb-6">
                Thanks for choosing us again 🌟
              </p>
              <button aria-label="Continue Welcome Back"
                onClick={continuepop}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-full"
              >
                Continue
              </button>
            </>

          </div>
        </div>
      }
      {
        type === 3 &&
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[999999]">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-md text-center relative">
            <>
              <h2 className="text-2xl font-bold text-purple-700 mb-3">
                Welcome to Dhwani Astro!
              </h2>
              <p className="text-gray-600 mb-6">
                Enter your good name to get started ✨
              </p>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 outline-none text-center"
                placeholder="Enter your name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              /> 
              <button aria-label="Submit Name"
                onClick={() => {
                  handleupdatename()

                }}
                    disabled={nameloading}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-full"
              >
                Submit
              </button>
            </>
          </div>
        </div>
      }

     
    </div>
  );
};

export default SignInModal;
