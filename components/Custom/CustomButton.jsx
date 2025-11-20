"use client";
import React, { useEffect, useState,memo } from "react";
import { createPortal } from "react-dom";

import toast from "react-hot-toast";
import { useLanguage } from "@/app/context/LangContext";
import SignInModal from "../Homepagecomp/Signin/Signin";
import { cookieHelper } from "@/src/helpers/cookieHelper";
import { useSelector } from "react-redux";



const variantClasses = {
  purple:
    "bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 hover:bg-purple-600 text-white rounded-full px-8 py-2",
  green:
    "text-xs justify-end items-end  bg-green-600 text-white md:px-4 md:py-2 px-2 py-2 rounded-full",
  red: "neumorphism cursor-pointer flex items-center gap-2 px-4 py-1.5 rounded-full border-1 border-rose-600 text-rose-600 hover:scale-105",
  redo: "text-xs justify-end items-end  bg-red-500 text-white md:px-4 md:py-2 px-2 py-1 rounded-full",
  yellow:
    "text-xs justify-end items-end  bg-yellow-500 text-white md:px-4 md:py-2 px-2 py-1 rounded-full",
  redc:
    "cursor-pointer text-[13px] px-3 py-1 font-semibold rounded-lg shadow-lg border-1 border-rose-600 text-rose-600 hover:scale-105 text-sm bg-white",
  gcircle:
    "bg-green-500 hover:bg-green-600 cursor-pointer text-white px-3 py-3 rounded-full shadow-md transition",
  btngrad:
    "bg-gradient-to-r from-[#6a4dbc] to-[#f2994a] shadow-lg px-3 py-1.5 hover:scale-102 rounded-full text-white text-sm ",
};

 function CustomButton({
  type = "button",
  onClick,
  className = "",
  children,
  variant,
  ...props
}) {
  const [isMounted, setIsMounted] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const { messages: t } = useLanguage();





  const {token}= useSelector((state=>state.auth));

   useEffect(() => {
    const cookieToken = cookieHelper.get("access_token"); 
    if (token || cookieToken) {
      setIsMounted(true);
    }
  }, [token]);

  const loginpopup = () => {
    
          
    toast.error(`${t?.pop?.pop1 || "You Are Offline. Please Connect to Login"}`);
        
   
  };

  return (
    <>
      {isMounted ? (
        <button aria-label={t?.pop?.pop1 || "You Are Offline. Please Connect to Login"}
          type={type}
          onClick={onClick}
          {...props}
          className={`cursor-pointer shadow ${variantClasses[variant]} ${className}`}
        >
          {children}
        </button>
      ) : (
        <button aria-label={t?.pop?.pop1 || "You Are Offline. Please Connect to Login"}
          type={type}
          {...props}
          onClick={loginpopup}
          className={`cursor-pointer shadow ${variantClasses[variant]} ${className}`}
        >
          {children}
        </button>
      )}

      {showLogin &&
        createPortal(
          <div className="fixed inset-0 z-[99999999] flex items-center justify-center bg-black/10 ">
            <SignInModal onClose={() => setShowLogin(false)} />
          </div>,
          document.body
        )}
    </>
  );
}



export default React.memo(CustomButton);