"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaShoppingCart, FaWallet, FaSignOutAlt } from "react-icons/fa";
import { localStorageHelper } from "@/src/helpers/localStorageHelper";
import toast from "react-hot-toast";
import { resetPaymentStatus } from "../app/redux/reducer/auth/userSlice";
import { useDispatch } from "react-redux";
import { RxDashboard } from "react-icons/rx";
import { BiSupport } from "react-icons/bi";
import { customer_url } from "@/app/redux/config/apiConfig";

// import { persistStore } from "redux-persist";

// import { persistor } from '../store' // your redux persistor

import { persistor } from "../app/redux/store";
import { useRouter } from "next/navigation";


export default function Header({ openSignInModal }) {
  //  user profile
  const [isUserOpen, setIsUserOpen] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event) => {
      const dropdown = document.querySelector(".user-container");
      if (dropdown && !dropdown.contains(event.target)) {
        setIsUserOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);


  const [value, setValue] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    const cartItems = localStorageHelper.getItem("access_token");
    if (cartItems) {
      setValue(true);
    }
  });






  const LogOut = () => {
    localStorageHelper.removeItem("access_token");
    toast.success("Logout successfully", {
      position: "top-center",
    });
    persistor.purge()

    router.push("/");

    dispatch(resetPaymentStatus());
    setValue(false);
  };
  return (
    <header className="z-50 flex items-center justify-between w-full p-1 px-2 shadow-lg head-top bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 md:px-18">
      <div className="w-1/3 ml-8 dslogo sm:w-1/2 sm:ml-0">
        <Link href="/">
          <Image
            src="/ds-img/logo.webp"
            width={160}
            height={40}
            alt="Logo image"
            className="w-28 sm:w-37"
            priority
          />
        </Link>
      </div>

      <div className="items-center justify-center hidden w-1/3 sm:hidden">
        <Image
          src="/ds-img/ganeshji.webp"
          width={50}
          height={50}
          alt="Ganesh Ji Image"
          className="w-13"
          loading="lazy"
        />
      </div>

      <div className="items-center justify-end hidden w-1/3 gap-4 sm:flex sm:gap-2 sm:w-1/2">
        {/* <Link
          href="/userchat"
   
          className="max-md:hidden p-1.5 text-[13.5px] sm:text-xs sm:w-24 font-medium text-[#000] rounded-md bg-[#f5f5a8]"
        >
          Live Session
        </Link> */}
        <Link
          href={"/blogComp"}
          className="max-md:hidden p-1.5 text-[13.5px] sm:w-15 sm:text-xs font-medium text-[#000] rounded-md bg-[#f5f5a8]"
        >
          Blogs
        </Link>

        <select
          aria-label="language"
          name="lang"
          id="lang"
          className="p-1.5 text-[13.5px] sm:text-xs cursor-pointer font-medium text-[#000] rounded-md bg-[#ffd70a]"
          defaultValue="Eng (EN)"
        >
          <option value="Eng (EN)" className="text-[#000] sm:text-xs">
            Eng (EN)
          </option>
          <option value="Hin (HI)" className="text-[#000] sm:text-xs">
            Hin (HI)
          </option>
        </select>

        {!value && (
          <button
            onClick={openSignInModal}
            className="p-1.5 text-[13.5px] cursor-pointer sm:text-xs sm:w-14 lg:text-[13.5px] lg:w-18 font-medium rounded-md bg-[#dc3545] text-[#FFD70a]"
          >
            Sign In
          </button>
        )}
        {value && (
          <button
            onClick={LogOut}
            className="p-1.5 text-[13.5px] cursor-pointer sm:text-xs sm:w-14 lg:text-[13.5px] lg:w-18 font-medium rounded-md bg-[#dc3545] text-[#ffd70a]"
          >
            SignOut
          </button>
        )}
        <Link href="#" className="hidden">
          <FaShoppingCart className="text-[#ffd70a] text-[25px] hidden" />
        </Link>
        <div className="relative inline-block user-container">

          {

            value &&

            <div className="user-drop relative cursor-pointer" onClick={() => setIsUserOpen(prev => !prev)}>
              <Image
                src="/ds-img/user2.webp"
                width={35}
                height={35}
                alt="User Image"
                className="user-image"
                loading="lazy"
              />
            </div>
          }

          {isUserOpen && (
            // bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900
            <div className="absolute left-[-9rem] z-30 w-50 p-3 mt-2 space-y-3 bg-[#000000ae] bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 rounded-lg shadow-lg   top-full">
              <ul className="user-profile-dropdown gap-4 space-y-3 bg-[#ffffff29] shadow-xl rounded-lg p-2">
                <li className="hover:bg-[#ffffffce] px-3 py-2 rounded-lg user-drp-hvr">
                  <Link
                    href={customer_url}
                    className="free-drp-a flex items-center"
                    target=""
                  >
                    <RxDashboard className="user-drp-img text-xl text-purple-900 font-semibold" />
                    <p className="user-drp-txt text-[#fff] text-sm font-semibold">
                      Dashboard
                    </p>
                  </Link>
                </li>
                <li className="hover:bg-[#ffffffce] px-3 py-2 rounded-lg user-drp-hvr">
                  <Link
                    href={customer_url}
                    className="free-drp-a flex items-center "
                  >
                    <FaWallet className="user-drp-img text-xl text-purple-900 font-semibold" />
                    <p className="user-drp-txt text-[#fff] text-sm font-semibold">Wallet</p>
                  </Link>
                </li>
                {/* <li className="hover:bg-[#ffffffce] px-3 py-2 rounded-lg user-drp-hvr">  
                  <Link
                    href={"/inKundli/getKundlipage/matchHoro"}
                    className="free-drp-a flex items-center"
                  >
                   <BiSupport  className="user-drp-img text-xl text-purple-900 font-semibold" />
                    <p className="user-drp-txt text-[#fff] text-sm font-semibold">Support Chat</p>
                  </Link>
                </li> */}
                {/* <li className="hover:bg-[#ffffffce] px-3 py-2 rounded-lg user-drp-hvr"   onClick={LogOut}>
                 
                    <FaSignOutAlt className="user-drp-img text-xl text-purple-900 font-semibold" />
                    <p className="user-drp-txt text-[#fff] text-sm font-semibold">Sign Out</p>
                 
                </li> */}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 sm:hidden sm:pr-5 ">
        <Link
          href={"/blogComp"}
          className="p-1 text-[10px] cursor-pointer rounded-sm text-[#000] bg-[#f5f5a8]"
        >
          Blogs
        </Link>
        <Link
          href="#"
          className="p-1 text-[10px] cursor-pointer w-13 font-medium rounded-sm bg-[#dc3545] text-[#ffd70a]"
        >
          Sign In
        </Link>
        <Link href="#" className="hidden">
          <FaShoppingCart className="text-[#ffd70a] text-[25px] " />
        </Link>


        <div className="relative inline-block user-container">
          <Link href="#">
            <Image
              src="/ds-img/user2.webp"
              width={35}
              height={35}
              alt="User Image"
              className="w-6 h-6 user-image"
              loading="lazy"
            />
          </Link>
        </div>



      </div>
    </header>
  );
}
