"use client";

import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
import { RxCrossCircled } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import { sendOtpRequest, verifyOtpSuccess, verifyOtpRequest, resetStatusCode } from "@/app/redux/reducer/auth/authSlice";

import { getUserFetch } from "../../../app/redux/reducer/auth/userSlice";
import { useLanguage } from "@/app/context/LangContext";
import { useRouter } from "next/navigation";
import { cookieHelper } from "@/src/helpers/cookieHelper";
const SignInModal = ({ onClose }) => {
  const { messages: t } = useLanguage();
  const dispatch = useDispatch();
  const [phone, setPhone] = useState("");
  const router = useRouter();

  const length = 4;
  const [otp, setOtp] = useState(new Array(length).fill(""));
  const {
    isLoggedIn,
    user,
    token,
    otpSent,
    loading,
    error,
    statusCode,
    otpnumber,
  } = useSelector((state) => state.auth);



  const handleChange = (e, index) => {
    const value = e.target.value;

    if (!value) return;

    const newOtp = [...otp];

    if (value.length > 1) {
      const digits = value.split("").slice(0, otp.length - index);
      for (let i = 0; i < digits.length; i++) {
        newOtp[index + i] = digits[i];
      }
      setOtp(newOtp);

      const nextIndex = index + digits.length;
      if (nextIndex < otp.length) {
        document.getElementById(`otp-${nextIndex}`)?.focus();
      }
    }
    else {
      newOtp[index] = value.replace(/\D/, "");
      setOtp(newOtp);

      if (value && index < otp.length - 1) {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }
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
      return;
    }

    const name = "Guest";
    const gmail = "";
    const phonenumber = phone;


    const otp = Math.floor(1000 + Math.random() * 9000);


    dispatch(sendOtpRequest({ name, phonenumber, gmail, otp }));


    // dispatch(sendOtpRequest({ name, phonenumber, gmail }));

    toast.success('OTP sent successfully! (demo only)', { position: "top-center" });
  };



  const handleVerifyOTP = () => {
    if (!/^\d{4}$/.test(otp.join(""))) {
      toast.error(`${t?.pop?.digit || "Please enter a valid 4-digit OTP!"}`);
      return;
    }
    if (otp.join("") === "") {
      toast.error(`${t?.pop?.enter || "Please enter the OTP received"}`);
      return;
    }
    const phonenumber = phone;
    dispatch(verifyOtpRequest({ phonenumber, otp: otp.join("") }));
  };
  useEffect(() => {
    if (statusCode === 200) {
      toast.success(`${t?.pop?.verify || "OTP verified successfully!"}`, {
        position: "top-center",
      });

      dispatch(resetStatusCode());
      onClose();
      cookieHelper.set("access_token", token);
      cookieHelper.set("user_detail", user);
      // localStorageHelper.setItem();
      // localStorageHelper.setItem("user_detail", user);


      dispatch(getUserFetch());

    } else if (statusCode === 201) {
      toast.error(`${t?.pop?.valid || "Please Enter Valid OTP!"}`, {
        position: "top-center",
      });

      dispatch(resetStatusCode());
    }
  }, [statusCode, token, user]);

  const term = () => {
    router.push("/privacyp")
  }
  const privacy = () => {
    router.push("/privacyp")
  }

  return (
    // <div className="fixed z-[9999999999]  flex items-center justify-center bg-[#00000079] bg-opacity-50 ">
    <div className="flex  flex-col w-full max-w-2xl overflow-hidden text-black bg-white rounded-lg shadow-lg">
      <div className="relative py-4 flex items-center justify-center bg-[#3f1069]">
        <span className="text-xl font-semibold text-white">
          {t?.sign?.cont || "Continue With Mobile"}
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
            {t?.sign?.wel || "Welcome to Dhwani Astro"}
          </h2>
          <p className="mt-2 text-xs text-center">
            {t?.sign?.tag || "Please Sign In"}
          </p>
          <h2 className="text-xl font-bold text-center">
            OTP (for dev): {otpnumber}
          </h2>

        </div>

        {/* Right Side */}
        {!otpSent && (
          <div className="flex flex-col items-center justify-center w-3/5 gap-2 p-8">
            <h3 className="text-xl font-semibold text-center">

            </h3>
            <p className="text-base text-center text-gray-600">
              {t?.sign?.s2 || "You will receive a 4 digit code for verification"}
            </p>

            <label className="mt-1 mb-1 text-sm">
              {t?.sign?.s3 || " Enter your phone number"}
            </label>
            <div className="flex items-center gap-3 rounded">
              <span className="flex items-center px-3 py-2 text-sm bg-gray-100 border border-gray-200 rounded-lg shadow-lg">
                🇮🇳 +91
              </span>
              <input
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg placeholder:text-xs shadow-lg outline-none"
                placeholder={t?.sign?.num || "10 Digits mobile number"}
                value={phone}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "");
                  if (val.length <= 10) setPhone(val);
                }}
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
              {loading ? `${t?.pop?.sotp || "Sending OTP..."}` : `${t?.pop?.get || "GET OTP"}`}
            </button>

            <div className="mt-4 text-xs  text-center text-gray-500">
              {t?.sign?.s4 || "By Signing up, you agree to our"}{" "}
        <div className="flex items-center gap-2">
                <div onClick={term} href="#" className="text-blue-600 underline">
                {t?.sign?.s5 || "Terms of Use"}
              </div>{" "}
              {t?.sign?.s7 || "and"}{" "}
              <div onClick={privacy} className="text-blue-600 underline">
                {t?.sign?.s6 || " Privacy Policy"}
              </div>
        </div>
            </div>
          </div>
        )}

        {otpSent && (
          <div className="flex flex-col items-center justify-center w-3/5 gap-4 p-8 otp">
            <div className="text-base font-semibold">
              <span>{t?.pop?.sentto || "OTP sent successfully to"}</span>{" "}
              <span className="text-base font-bold">+91- {phone}</span>{" "}
            </div>
            <div className="flex mt-4 space-x-4">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="number"
                  maxLength="1"
                  value={digit}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onChange={(e) => handleChange(e, index)}
                  className="w-12 h-12 text-lg text-center border-2 border-gray-200 rounded-lg shadow focus:outline-none"
                />
              ))}
            </div>

            <button
              className={`mt-4 w-[70%] text-black font-semibold py-2 rounded-full ${loading
                ? "bg-yellow-300 cursor-not-allowed"
                : "bg-yellow-400 hover:bg-yellow-500"
                }`}
              onClick={handleVerifyOTP}
              disabled={loading}
            >
              {t?.pop?.votp || "Verify OTP"}
            </button>
            {/* 
            <div className="flex items-center mt-4 space-x-4">
              <span className="text-green-600 font-sm">
                {t?.pop?.resend || "Resend OTP available"}
              </span>
              <span className="text-red-400">10s</span>
            </div> */}
          </div>
        )}
      </div>
    </div>
    // </div>
  );
};

export default SignInModal;
