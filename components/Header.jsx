"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { persistor } from "../app/redux/store";
import { resetPaymentStatus } from "../app/redux/reducer/auth/userSlice";
import toast from "react-hot-toast";

import { RxDashboard } from "react-icons/rx";
import { FaWallet } from "react-icons/fa";
import LanguageSwitcher from "../components/Custom/LangSwitcher";
import { useLanguage } from "../app/context/LangContext";
import { cookieHelper } from "@/src/helpers/cookieHelper";
import { logout } from "@/app/redux/reducer/auth/authSlice";
import Snowfall from "./Custom/Snowfall";




export default function Header({ openSignInModal }) {
  const { messages: t } = useLanguage();
  const [isUserOpen, setIsUserOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();



  useEffect(() => {
    const handleClickOutside = (event) => {
      const dropdown = document.querySelector(".user-container");
      if (dropdown && !dropdown.contains(event.target)) setIsUserOpen(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);
  const token = cookieHelper.get("access_token");
  useEffect(() => {



    if (token) {
      setIsLoggedIn(!!token);
    }

  }, [token]);

  const LogOut = () => {
    cookieHelper.remove("access_token");
    toast.success(t?.header?.logoutSuccess || "Logout successfully", {
      position: "top-center",
    });
  dispatch(logout());
    router.push("/");
    dispatch(resetPaymentStatus());
    setIsLoggedIn(false);
  };

  return (
    <>
    {/* <Snowfall/> */}
    <header className="z-50 flex items-center justify-between w-full p-1 px-2 shadow-lg head-top bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 md:px-18">
      {/* Logo */}
      <div className="w-1/3 ml-8 dslogo sm:w-1/2 sm:ml-0">
        <Link href="/">
          <Image
            src="/ds-img/logo.webp"
            width={160}
            height={40}
            alt="Logo"
            className="w-28 sm:w-37"
            priority
          />
        </Link>
      </div>

      {/* Middle image */}
      <div className="items-center justify-center hidden w-1/3 sm:hidden">
        <Image
          src="/ds-img/ganeshji.webp"
          width={50}
          height={50}
          alt="Ganesh Ji"
          className="w-13"
          loading="lazy"
        />
      </div>

      {/* Desktop nav */}
      <div className="items-center justify-end hidden w-1/3 gap-4 sm:flex sm:gap-2 sm:w-1/2">
        <LanguageSwitcher />
        <Link
          href="/blogComp"
          className="max-md:hidden px-3 py-1 text-sm  sm:w-15  font-medium text-black rounded-md bg-[#f5f5a8]"
        >
          {t?.header?.blogs || "Blogs"}
        </Link>



        {!isLoggedIn && (
          <button aria-label="Sign In"
            onClick={openSignInModal}
            className="px-3 py-1  cursor-pointer text-xs sm:text-sm sm:w-fit lg:text-[13.5px] lg:w-fit font-medium rounded-md bg-[#b92c3a] text-[#FFD70a]"
          >
            {t?.header?.signIn || "Sign In"}
          </button>
        )}

        {isLoggedIn && (
          <button aria-label="Sign Out"
            onClick={LogOut}
            className="px-3 py-1  cursor-pointer text-xs sm:text-sm sm:w-fit lg:text-[13.5px] lg:w-fit font-medium rounded-md bg-[#b92c3a] text-[#ffd70a]"
          >
            {t?.header?.signOut || "Sign Out"}
          </button>
        )}

        {isLoggedIn && (
          <div className="relative inline-block user-container">
            <div
              className="user-drop relative cursor-pointer"
              onClick={() => setIsUserOpen((prev) => !prev)}
            >
              <Image
                src="/ds-img/user2.webp"
                width={35}
                height={35}
                alt="User"
                className="user-image"
                loading="lazy"
              />
            </div>

            {isUserOpen && (
              <div className="absolute -left-36 z-30 w-50 p-3 mt-2 space-y-3 bg-[#000000ae] bg-linear-to-r from-purple-900 via-purple-800 to-purple-900 rounded-lg shadow-lg top-full">
                <ul className="user-profile-dropdown gap-4 space-y-3 bg-[#ffffff29] shadow-xl rounded-lg p-2">
                  <li className="hover:bg-[#ffffffce] px-3 py-2 rounded-lg user-drp-hvr">
                  <Link href={`https://customer-dashboard-1-1piy.onrender.com/dashboard/${token}`}
                    className="free-drp-a flex items-center">
                      <RxDashboard className="user-drp-img text-xl text-purple-900 font-semibold" />
                      <p className="user-drp-txt text-white text-sm font-semibold">
                        {t?.header?.dashboard || "Dashboard"}
                      </p>
                    </Link>
                  </li>
                  {/* <li className="hover:bg-[#ffffffce] px-3 py-2 rounded-lg user-drp-hvr">
                    <Link href="/" className="free-drp-a flex items-center">
                      <FaWallet className="user-drp-img text-xl text-purple-900 font-semibold" />
                      <p className="user-drp-txt text-[#fff] text-sm font-semibold">
                        {t?.header?.wallet || "Wallet"}
                      </p>
                    </Link>
                  </li> */}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile nav */}
      <div className="flex items-center justify-end gap-2 sm:hidden sm:pr-5">
        <Link
          href="/blogComp"
          className="p-1 text-[10px] cursor-pointer rounded-sm text-black bg-[#f5f5a8]"
        >
          {t?.header?.blogs || "Blogs"}
        </Link>
        <button aria-label="Sign In"
          onClick={openSignInModal}
          className="p-1 text-[10px] cursor-pointer w-13 font-medium rounded-sm bg-[#b92c3a] text-[#ffd70a]"
        >
          {t?.header?.signIn || "Sign In"}
        </button>

        <div className="relative inline-block user-container">
          <Image
            src="/ds-img/user2.webp"
            width={35}
            height={35}
            alt="User"
            className="w-6 h-6 user-image"
            loading="lazy"
          />
        </div>
      </div>
    </header>
    </>
  );
}
