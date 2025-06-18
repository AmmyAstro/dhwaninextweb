import React from "react";
import { FaWallet } from "react-icons/fa";
import { IoFilterOutline, IoSearch } from "react-icons/io5";
import { HiOutlineSortDescending } from "react-icons/hi";
import { useRouter } from "next/navigation";
import { callAstroData, chatAstroData } from "../navbarcomp/ccastrodata";
export const astroData = [...chatAstroData, ...callAstroData];

export default function FilterBar({
  title ,
  balance = 0,
  // onRecharge,
  onFilter,
  onSort,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search by Name",
  mode ,
}) {
  const router = useRouter();


  const onRecharge = () => {
    router.push(`/homepage/${mode}Astro/repack?mode=${mode}`)
  }


  return (
    <div className="flex flex-col sm:flex-col lg:flex-row justify-between items-center sm:w-[95%] w-full gap-2 sm:gap-1">
      <h1 className="text-[#2f1254] text-md sm:text-xl py-1 text-center font-bold">
        {title}
      </h1>


      <div className="ava-search gap-10 sm:gap-2 flex items-center justify-between w-full sm:w-auto pb-2 sm:py-0">
        <div className="avail-bal-rech flex items-center justify-between gap-5 border-purple-500 rounded-lg p-0">
          <div className="avail-bal">
            <h5 className="text-[#000] flex items-center text-sm">
              <FaWallet className="text-xl" /> &nbsp; : ₹ {balance.toFixed(2)}
            </h5>
          </div>
          <div className="recharge-btn">
            <button
              className="cursor-pointer text-xs sm:text-sm py-1.5 px-4 rounded-full border border-b-green-600 text-green-600"
              onClick={onRecharge}
            >
              Recharge
            </button>
          </div>
        </div>

        <div className="filter-sort-search flex items-center justify-between gap-5">
          <div className="fixed z-22 bottom-0 left-0 md:relative filter-items bg-[#2f1254] p-2 py-3 w-full md:bg-transparent flex items-center justify-between sm:gap-1">
            <div className="filter-btn">
              <button
                className="text-xs sm:text-sm py-2 px-4 w-40 sm:w-30 xl:w-25 flex items-center bg-[#ffd70a] justify-center gap-1 rounded-full border border-[#ffd70a]"
                onClick={onFilter}
              >
                <IoFilterOutline className="text-[#000]" />
                <h5 className="text-[#000]">Filter</h5>
              </button>
            </div>
            <div className="sort-btn">
              <button
                className="text-xs sm:text-sm py-2 px-4 w-40 sm:w-30 xl:w-25 bg-[#ffd70a] flex items-center justify-center gap-1 rounded-full border border-[#ffd70a]"
                onClick={onSort}
              >
                <HiOutlineSortDescending className="text-[#000]" />
                <h5 className="text-[#000]">Sort</h5>
              </button>
            </div>
          </div>

          <div className="search-astro h-[2rem] w-[8rem] sm:w-[8rem] flex items-center gap-1 px-5 rounded-full border border-green-600">
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="w-full text-[#000] p-0 px-1 text-sm sm:text-md outline-none border-none rounded-full placeholder:text-[10px]"
              value={searchValue}
              onChange={onSearchChange}
            />
            <IoSearch className="text-[#000]" />
          </div>
        </div>
      </div>
    </div>
  );
}
