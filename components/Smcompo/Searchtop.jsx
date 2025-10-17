'use client';

import CustomInput from "../Custom/CustomInput";
import { IoFilterOutline, IoSearch } from "react-icons/io5";
import { useLanguage } from "@/app/context/LangContext";
export default function Searchtop({
    searchValue,
    onSearchChange,
    searchPlaceholder = `${t?.comfree.search || "Looking for something? Just type it..."}`,
}) {
    const {messages:t} = useLanguage();
    return (
        <div className="ui-group w-full">
            <div className=" bl-rec text-center flex flex-row items-center w-full justify-center gap-5">
                <span className="uproline w-full hidden sm:flex"></span>

                <form action="#" method="get" className="w-full">
                    <span className="dash-span-inp w-full  rounded-full items-center bg-white flex ">

                        <CustomInput
                            type="text"
                            placeholder={searchPlaceholder}
                            className="dash-inp focus:none text-black focus:ring-0 outline-0 border-0 placeholder:text-[#666] placeholder:text-xs"
                            value={searchValue}
                            onChange={onSearchChange}
                        />
                        <IoSearch className="text-[#000]" />
                    </span>
                </form>
                <span className="uproline w-full hidden sm:flex"></span>
            </div>
        </div>
    );

}