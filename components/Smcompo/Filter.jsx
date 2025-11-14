import React, { useEffect } from "react";
import { FaWallet } from "react-icons/fa";
import { IoFilterOutline, IoSearch } from "react-icons/io5";
import { HiOutlineSortDescending } from "react-icons/hi";
import { useRouter } from "next/navigation";
import { callAstroData, chatAstroData } from "../navbarcomp/ccastrodata";
export const astroData = [...chatAstroData, ...callAstroData];
import { RxCrossCircled } from "react-icons/rx";

import { useState } from "react";
import CustomButton from "../Custom/CustomButton";

import { useDispatch, useSelector } from "react-redux";
import { getUserFetch } from "../../app/redux/reducer/auth/userSlice";
import CustomInput from "../Custom/CustomInput";
import { fetchAstrologers } from "@/app/redux/reducer/astrologer/astrlogerSlice";
import { useLanguage } from "@/app/context/LangContext";
import { cookieHelper } from "@/src/helpers/cookieHelper";

export default function FilterBar({
  title,
  balance = 0,
  onFilter,
  onSort,
  searchValue,
  onSearchChange,
  mode,
  onSortChnage,
}) {
  const { messages: t } = useLanguage();
  const dispatch = useDispatch();
  const router = useRouter();

  const { loading, userData } = useSelector((state) => state.getuserDetail);

  const [user, setUser] = useState("");
  const onRecharge = () => {
    router.push('add-wallet-money/price-list');
  };

  useEffect(() => {
    const token = cookieHelper.get("access_token");

    if (token) {
      dispatch(getUserFetch());
      setUser(token);
    } else {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    if (userData) {
    }
  }, [userData]);

  // Filter button
  const [showPopup, setShowPopup] = useState(false);
  const [activeTab, setActiveTab] = useState("Skills");
  const [selectedFilters, setSelectedFilters] = useState({
    Skills: [],
    Languages: [],
    Rating: [],
    Experience: [],
    Price: [],
  });

  const data = {
    Skills: [
      "Vedic",
      "Tarot",
      "KP & Horary Astrology",
      "Lal Kitab",
      "Numerology",
      "Vastu",
      "Prashna",
      "Palmistry",
      "Naadi",
      "Pendulum Dowsing",
      "Fengshui",
      "Psychic Reading & Healing",
      "Love & Relationship",
      "Career in Education",
    ],
    Languages: ["English", "Hindi", "Tamil", "Bengali", "Gujarati", "Telugu"],
    Rating: ["1 Star", "2 Star", "3 Star", "4 Star", "5 Star"],
    Experience: [
      "0-5 Year",
      "5-10 Years",
      "10-15 Years",
      "15-20 Years",
      "20-25 Years",
    ],
    Price: ["0-20", "21-40", "41-60", "61-80"],
  };

  const toggleFilter = (tab, item) => {
    const current = selectedFilters[tab] || [];
    const updated = current.includes(item)
      ? current.filter((i) => i !== item)
      : [...current, item];
    setSelectedFilters((prev) => ({ ...prev, [tab]: updated }));
  };

  const resetFilters = () => {
    setSelectedFilters({ Skills: [], Languages: [], Rating: [] });
  };

  // Sort button
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selected, setSelected] = useState("popularity");

  const sortOptions = [
    { id: "expHigh", label: `${t?.astrocard?.sort1 || "Experience : High to Low"}` },
    { id: "expLow", label: `${t?.astrocard?.sort2 || "Experience : Low to High"}` },
    { id: "priceHigh", label: `${t?.astrocard?.sort3 || "Price : High to Low"}` },
    { id: "priceLow", label: `${t?.astrocard?.sort4 || "Price : Low to High"}` },
    { id: "ratingHigh", label: `${t?.astrocard?.sort5 || "Rating : High to Low"}` },
    { id: "ratingLow", label: `${t?.astrocard?.sort6 || "Rating : Low to High"}` },
  ];

  const handleSortSelect = (id) => {
    setSelected(id);
    setIsSortOpen(false);
    if (onSortChnage) onSortChnage(id);
  };

  const handleReset = () => {
    setSelected("popularity");
    setIsSortOpen(false);
    if (onSortChnage) onSortChnage("popularity");
  };

  return (
    <div className="flex flex-col sm:flex-col lg:flex-row justify-between items-center sm:w-[95%] w-full gap-2 sm:gap-1">
      <button aria-label={`Filter by ${title}`}
        className="text-[#2f1254] text-md sm:text-xl py-1 text-center font-bold cursor-pointer"
      >
        {title}
      </button>

      <div className="flex items-center justify-between w-full gap-10 pb-2 ava-search sm:gap-2 sm:w-auto sm:py-0">
        <div className="flex items-center justify-between gap-5 p-0 border-purple-500 rounded-lg avail-bal-rech">
          <div className="avail-bal">


            {loading ? (
              <h5 className="text-black flex items-center text-sm">
                <FaWallet className="text-xl" /> &nbsp; ₹{userData.balance_amount}.00
              </h5>
            ) : (
              <h5 className="text-black text-sm"></h5>
            )}
          </div>
          <div className="recharge-btn">
            <button aria-label="Recharge Account"
              className="cursor-pointer text-xs sm:text-sm py-2 px-4 rounded-full border border-b-green-600 text-green-600"
              onClick={onRecharge}
            >
              {t?.astrocard?.recharge || "recharge"}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-5 filter-sort-search">
          <div className="fixed z-22 w-full bottom-0 left-0 md:relative filter-items bg-[#2f1254] p-2 py-3  md:bg-transparent flex items-center  justify-evenly sm:gap-3">
            {/* <div className="relative hidden filter-btn">
              <button
                className="text-xs cursor-pointer sm:text-sm py-2 px-4 w-40 sm:w-30 xl:w-25 flex items-center bg-[#ffd70a] justify-center gap-1 rounded-full border border-[#ffd70a]"
                onClick={() => setShowPopup(true)}
              >
                <IoFilterOutline className="text-[#000]" />
                <h5 className="text-[#000]">Filter</h5>
              </button>

              {showPopup && (
                <div className="bg-linear-to-r z-100 from-yellow-100 to-yellow-200 absolute top-full mt-2 left-[-200]  bg-white shadow-lg rounded-2xl p-4 space-y-3 w-100">
                  <div className="bg-white w-full max-w-4xl h-[350px] rounded-lg shadow-lg flex relative overflow-hidden">
                    <button
                      onClick={() => setShowPopup(false)}
                      className="absolute text-xl font-bold text-gray-500 top-2 right-3 hover:text-black"
                    >
                      <RxCrossCircled />
                    </button>

                    <div className="flex flex-col h-[350px] w-full ">
                      <div className="flex items-start h-[350px] w-full ">
                        <div className="w-1/3 p-2 space-y-1 bg-gray-100 border-r h-fit">
                          {Object.keys(data).map((tab) => (
                            <button
                              key={tab}
                              onClick={() => setActiveTab(tab)}
                              className={`block w-full rounded-lg px-4 py-2 text-left font-medium text-sm ${activeTab === tab
                                ? "bg-purple-900 text-white"
                                : "text-purple-900 hover:bg-purple-100"
                                }`}
                            >
                              {tab.toUpperCase()}
                            </button>
                          ))}
                        </div>

                        <div className="w-2/3  h-[295px] p-4 ps-7 overflow-y-auto  gap-5 content-start justify-start">
                          {data[activeTab].map((item, index) => (
                            <label
                              key={index}
                              className="flex items-start mb-2 space-x-2 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={selectedFilters[activeTab].includes(
                                  item
                                )}
                                onChange={() => toggleFilter(activeTab, item)}
                                className="text-purple-400 rounded-full form-checkbox"
                              />
                              <span className="text-sm text-gray-800">
                                {item}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="bottom-0 left-0 flex items-center justify-end w-full gap-5 px-6 py-3 bg-white border-t ">
                        <CustomButton
                          onClick={resetFilters}
                          variant={"red"}
                          className=""
                        >
                          Reset
                        </CustomButton>

                        <CustomButton
                          onClick={() => {
                            setShowPopup(false);
                          }}
                          variant={"green"}
                        >
                          Apply
                        </CustomButton>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div> */}


            <div className="relative sort-btn">
              <button aria-label="Sort Options"
                className="sort-button cursor-pointer text-xs sm:text-sm py-2 px-8 w-fit bg-[#ffd70a] flex items-center justify-center gap-1 rounded-full border border-[#ffd70a]"
                onClick={() => setIsSortOpen((prev) => !prev)}
              >
                <HiOutlineSortDescending className="text-black" />
                <h5 className="text-black">{t?.astrocard?.sort || "Sort"}</h5>
              </button>
              {isSortOpen && (
                <div className="absolute sm:left-0 -left-16  z-30 w-50 sm:w-64 p-4 sm:mt-2 space-y-3 bg-white rounded-2xl shadow-lg bg-linear-to-r from-yellow-100 to-yellow-200 -top-50 md:top-full">
                  {sortOptions.map((option) => (
                    <label
                      key={option.id}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="sort"
                        value={option.id}
                        checked={selected === option.id}
                        onChange={() => handleSortSelect(option.id)}
                        className="text-blue-500 form-radio"
                      />
                      <span className="sm:text-sm text-xs text-gray-800">{option.label}</span>
                    </label>
                  ))}
                </div>
              )}

            </div>

            <div className="relative reset-btn">
              <button aria-label="Reset Sort Options"
                className="cursor-pointer text-xs sm:text-sm py-2 px-8 w-fit bg-[#ffd70a] flex items-center justify-center gap-1 rounded-full border border-[#ffd70a]"
                onClick={handleReset}
              >
                <HiOutlineSortDescending className="text-black" />
                <h5 className="text-black">{t?.astrocard?.reset || "Reset"}</h5>
              </button>
            </div>

          </div>

          <div className="search-astro h-[2.1rem] w-50 sm:w-68 flex items-center gap-1 px-5 rounded-full border border-green-600">
            <CustomInput
              type="text"
              placeholder={t?.astrocard?.search || "Search by name.."}
              className="w-full text-black p-0 px-1 text-sm sm:text-md outline-none border-none rounded-full placeholder:text-[12px]"
              value={searchValue}
              onChange={onSearchChange}
            />
            <IoSearch className="text-black" />
          </div>
        </div>
      </div>
    </div>
  );
}
