"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { persistor } from "../app/redux/store";
import { resetPaymentStatus } from "../app/redux/reducer/auth/userSlice";
import toast from "react-hot-toast";

// import { RxDashboard } from "react-icons/rx";
import LanguageSwitcher from "../components/Custom/LangSwitcher";
import { useLanguage } from "../app/context/LangContext";
import { cookieHelper } from "@/src/helpers/cookieHelper";
import { logout } from "@/app/redux/reducer/auth/authSlice";
// import Snowfall from "./Custom/Snowfall";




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
                        {/* <RxDashboard className="user-drp-img text-xl text-purple-900 font-semibold" /> */}
                        <svg width="25px" height="25px" viewBox="0 0 15 15" fill="white" xmlns="http://www.w3.org/2000/svg">
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M2.8 1L2.74967 0.99997C2.52122 0.999752 2.32429 0.999564 2.14983 1.04145C1.60136 1.17312 1.17312 1.60136 1.04145 2.14983C0.999564 2.32429 0.999752 2.52122 0.99997 2.74967L1 2.8V5.2L0.99997 5.25033C0.999752 5.47878 0.999564 5.67572 1.04145 5.85017C1.17312 6.39864 1.60136 6.82688 2.14983 6.95856C2.32429 7.00044 2.52122 7.00025 2.74967 7.00003L2.8 7H5.2L5.25033 7.00003C5.47878 7.00025 5.67572 7.00044 5.85017 6.95856C6.39864 6.82688 6.82688 6.39864 6.95856 5.85017C7.00044 5.67572 7.00025 5.47878 7.00003 5.25033L7 5.2V2.8L7.00003 2.74967C7.00025 2.52122 7.00044 2.32429 6.95856 2.14983C6.82688 1.60136 6.39864 1.17312 5.85017 1.04145C5.67572 0.999564 5.47878 0.999752 5.25033 0.99997L5.2 1H2.8ZM2.38328 2.01382C2.42632 2.00348 2.49222 2 2.8 2H5.2C5.50779 2 5.57369 2.00348 5.61672 2.01382C5.79955 2.05771 5.94229 2.20045 5.98619 2.38328C5.99652 2.42632 6 2.49222 6 2.8V5.2C6 5.50779 5.99652 5.57369 5.98619 5.61672C5.94229 5.79955 5.79955 5.94229 5.61672 5.98619C5.57369 5.99652 5.50779 6 5.2 6H2.8C2.49222 6 2.42632 5.99652 2.38328 5.98619C2.20045 5.94229 2.05771 5.79955 2.01382 5.61672C2.00348 5.57369 2 5.50779 2 5.2V2.8C2 2.49222 2.00348 2.42632 2.01382 2.38328C2.05771 2.20045 2.20045 2.05771 2.38328 2.01382ZM9.8 1L9.74967 0.99997C9.52122 0.999752 9.32429 0.999564 9.14983 1.04145C8.60136 1.17312 8.17312 1.60136 8.04145 2.14983C7.99956 2.32429 7.99975 2.52122 7.99997 2.74967L8 2.8V5.2L7.99997 5.25033C7.99975 5.47878 7.99956 5.67572 8.04145 5.85017C8.17312 6.39864 8.60136 6.82688 9.14983 6.95856C9.32429 7.00044 9.52122 7.00025 9.74967 7.00003L9.8 7H12.2L12.2503 7.00003C12.4788 7.00025 12.6757 7.00044 12.8502 6.95856C13.3986 6.82688 13.8269 6.39864 13.9586 5.85017C14.0004 5.67572 14.0003 5.47878 14 5.25033L14 5.2V2.8L14 2.74967C14.0003 2.52122 14.0004 2.32429 13.9586 2.14983C13.8269 1.60136 13.3986 1.17312 12.8502 1.04145C12.6757 0.999564 12.4788 0.999752 12.2503 0.99997L12.2 1H9.8ZM9.38328 2.01382C9.42632 2.00348 9.49222 2 9.8 2H12.2C12.5078 2 12.5737 2.00348 12.6167 2.01382C12.7995 2.05771 12.9423 2.20045 12.9862 2.38328C12.9965 2.42632 13 2.49222 13 2.8V5.2C13 5.50779 12.9965 5.57369 12.9862 5.61672C12.9423 5.79955 12.7995 5.94229 12.6167 5.98619C12.5737 5.99652 12.5078 6 12.2 6H9.8C9.49222 6 9.42632 5.99652 9.38328 5.98619C9.20045 5.94229 9.05771 5.79955 9.01382 5.61672C9.00348 5.57369 9 5.50779 9 5.2V2.8C9 2.49222 9.00348 2.42632 9.01382 2.38328C9.05771 2.20045 9.20045 2.05771 9.38328 2.01382ZM2.74967 7.99997L2.8 8H5.2L5.25033 7.99997C5.47878 7.99975 5.67572 7.99956 5.85017 8.04145C6.39864 8.17312 6.82688 8.60136 6.95856 9.14983C7.00044 9.32429 7.00025 9.52122 7.00003 9.74967L7 9.8V12.2L7.00003 12.2503C7.00025 12.4788 7.00044 12.6757 6.95856 12.8502C6.82688 13.3986 6.39864 13.8269 5.85017 13.9586C5.67572 14.0004 5.47878 14.0003 5.25033 14L5.2 14H2.8L2.74967 14C2.52122 14.0003 2.32429 14.0004 2.14983 13.9586C1.60136 13.8269 1.17312 13.3986 1.04145 12.8502C0.999564 12.6757 0.999752 12.4788 0.99997 12.2503L1 12.2V9.8L0.99997 9.74967C0.999752 9.52122 0.999564 9.32429 1.04145 9.14983C1.17312 8.60136 1.60136 8.17312 2.14983 8.04145C2.32429 7.99956 2.52122 7.99975 2.74967 7.99997ZM2.8 9C2.49222 9 2.42632 9.00348 2.38328 9.01382C2.20045 9.05771 2.05771 9.20045 2.01382 9.38328C2.00348 9.42632 2 9.49222 2 9.8V12.2C2 12.5078 2.00348 12.5737 2.01382 12.6167C2.05771 12.7995 2.20045 12.9423 2.38328 12.9862C2.42632 12.9965 2.49222 13 2.8 13H5.2C5.50779 13 5.57369 12.9965 5.61672 12.9862C5.79955 12.9423 5.94229 12.7995 5.98619 12.6167C5.99652 12.5737 6 12.5078 6 12.2V9.8C6 9.49222 5.99652 9.42632 5.98619 9.38328C5.94229 9.20045 5.79955 9.05771 5.61672 9.01382C5.57369 9.00348 5.50779 9 5.2 9H2.8ZM9.8 8L9.74967 7.99997C9.52122 7.99975 9.32429 7.99956 9.14983 8.04145C8.60136 8.17312 8.17312 8.60136 8.04145 9.14983C7.99956 9.32429 7.99975 9.52122 7.99997 9.74967L8 9.8V12.2L7.99997 12.2503C7.99975 12.4788 7.99956 12.6757 8.04145 12.8502C8.17312 13.3986 8.60136 13.8269 9.14983 13.9586C9.32429 14.0004 9.52122 14.0003 9.74967 14L9.8 14H12.2L12.2503 14C12.4788 14.0003 12.6757 14.0004 12.8502 13.9586C13.3986 13.8269 13.8269 13.3986 13.9586 12.8502C14.0004 12.6757 14.0003 12.4788 14 12.2503L14 12.2V9.8L14 9.74967C14.0003 9.52122 14.0004 9.32429 13.9586 9.14983C13.8269 8.60136 13.3986 8.17312 12.8502 8.04145C12.6757 7.99956 12.4788 7.99975 12.2503 7.99997L12.2 8H9.8ZM9.38328 9.01382C9.42632 9.00348 9.49222 9 9.8 9H12.2C12.5078 9 12.5737 9.00348 12.6167 9.01382C12.7995 9.05771 12.9423 9.20045 12.9862 9.38328C12.9965 9.42632 13 9.49222 13 9.8V12.2C13 12.5078 12.9965 12.5737 12.9862 12.6167C12.9423 12.7995 12.7995 12.9423 12.6167 12.9862C12.5737 12.9965 12.5078 13 12.2 13H9.8C9.49222 13 9.42632 12.9965 9.38328 12.9862C9.20045 12.9423 9.05771 12.7995 9.01382 12.6167C9.00348 12.5737 9 12.5078 9 12.2V9.8C9 9.49222 9.00348 9.42632 9.01382 9.38328C9.05771 9.20045 9.20045 9.05771 9.38328 9.01382Z"
                            fill="#fff"
                          />
                        </svg>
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
