'use client';

import CustomInput from "../Custom/CustomInput";
import { IoFilterOutline, IoSearch } from "react-icons/io5";

export default function Searchtop() {
    return (
            <div className="ui-group w-full">
                <div className=" bl-rec text-center flex flex-row items-center justify-center gap-5">
                    <span className="uproline hidden sm:flex"></span>

                    <form action="#" method="get">
                        <span className="dash-span-inp w-[21rem] md:w-[23rem] rounded-full bg-white flex ">
                     
                            <CustomInput
                                type="search"
                                name="search"
                                className="dash-inp focus:none text-black focus:ring-0 outline-0 border-0 placeholder:text-[#666] placeholder:text-xs"
                                placeholder="Looking for something? Just type it..."
                            />
                            <IoSearch className="text-[#000]" />
                        </span>
                    </form>
                    <span className="uproline hidden sm:flex"></span>
                </div>
            </div>
    );

}